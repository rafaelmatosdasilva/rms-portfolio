/** node run.js <chromium|firefox|webkit|chrome|msedge|safari|ios|android> [folder of the built site] */
import { mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { checkPage, paths } from './checks.js'
import { serve } from './server.js'

const [browserName, root = '../../dist'] = process.argv.slice(2)
const port = 4173
const site = `http://localhost:${port}`
const sleep = ms => new Promise(done => setTimeout(done, ms))
const shots = resolve('screenshots')
mkdirSync(shots, { recursive: true })
let failures = 0

async function checkAll(page, name) {
  for (const path of paths) {
    let problems
    try {
      problems = await checkPage(page, path, name)
    } catch (error) {
      problems = [`could not finish: ${error.message.split('\n')[0]}`]
    }
    problems.push(...(page.errors?.splice(0) ?? []))
    failures += problems.length
    console.log(`${problems.length ? 'FAIL' : 'ok  '} ${name} ${path}`)
    for (const problem of problems) console.log(process.env.CI ? `::error::${name} ${path} ${problem}` : `     ${problem}`)
  }
}

function playwrightPage(tab) {
  const errors = []
  tab.on('pageerror', error => errors.push(`script error: ${error.message}`))
  return {
    errors,
    goto: path => tab.goto(site + path, { waitUntil: 'load' }),
    run: (action, ...args) => tab.evaluate(([code, values]) => (0, eval)(`(${code})`)(...values), [action.toString(), args]),
    wait: sleep,
    screenshot: name => tab.screenshot({ path: `${shots}/${name}.png` }),
  }
}

async function desktop() {
  const playwright = await import('playwright')
  const channel = ['chrome', 'msedge'].includes(browserName) ? browserName : undefined
  const browser = await playwright[channel ? 'chromium' : browserName].launch({ channel })
  console.log(browserName, browser.version(), process.platform)
  await Promise.all([['phone', 390, 664], ['tablet', 820, 1180], ['desktop', 1440, 900]].map(async ([size, width, height]) => {
    const context = await browser.newContext({ viewport: { width, height }, hasTouch: size !== 'desktop' })
    await checkAll(playwrightPage(await context.newPage()), `${browserName}-${size}`)
    await context.close()
  }))
  await browser.close()
}

async function android() {
  const { _android } = await import('playwright')
  const [device] = await _android.devices()
  const context = await device.launchBrowser()
  // Chrome on Android opens with a tab of its own, and asking it for a second one can fail.
  const tab = context.pages()[0] ?? await Promise.all([
    context.waitForEvent('page'),
    device.shell(`am start -a android.intent.action.VIEW -d ${site}/ com.android.chrome`),
  ]).then(([page]) => page)
  console.log('android', await tab.evaluate(() => navigator.userAgent))
  await checkAll(playwrightPage(tab), 'android-phone')
  await context.close()
  await device.close()
}

/** The real Safari, through the WebDriver that comes with macOS. */
async function safari(capabilities, name) {
  const driver = 'http://localhost:4444'
  const call = async (method, path, body) => {
    const response = await fetch(driver + path, { method, body: body && JSON.stringify(body), signal: AbortSignal.timeout(240_000) })
    const { value } = await response.json()
    if (!response.ok) throw new Error(`${value.error}: ${value.message}`)
    return value
  }
  const { sessionId, capabilities: actual } = await call('POST', '/session', { capabilities: { alwaysMatch: capabilities } })
  console.log(name, actual.browserVersion, actual.platformName, actual['safari:deviceName'] ?? '')
  const session = `/session/${sessionId}`
  try {
    if (name === 'safari-desktop') await call('POST', `${session}/window/rect`, { width: 1440, height: 900 })
    await checkAll({
      goto: path => call('POST', `${session}/url`, { url: site + path }),
      run: (action, ...args) => call('POST', `${session}/execute/sync`, { script: `return (${action}).apply(null, arguments)`, args }),
      wait: sleep,
      screenshot: async file => writeFileSync(`${shots}/${file}.png`, await call('GET', `${session}/screenshot`), 'base64'),
    }, name)
  } finally {
    await call('DELETE', session).catch(() => {})
  }
}

const server = await serve(resolve(root), port)
const runs = {
  android,
  safari: () => safari({ browserName: 'Safari' }, 'safari-desktop'),
  ios: () => safari({ browserName: 'Safari', platformName: 'iOS', 'safari:useSimulator': true, 'safari:deviceUDID': process.env.SIMULATOR_UDID }, 'iphone'),
}
try {
  await (runs[browserName] ?? desktop)()
} catch (error) {
  failures++
  console.log(process.env.CI ? `::error::${browserName} ${error.message}` : error)
}
server.closeAllConnections()
server.close()
console.log(failures ? `${failures} problems` : 'All good')
process.exit(failures ? 1 : 0)
