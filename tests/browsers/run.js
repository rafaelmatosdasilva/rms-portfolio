/** node run.js <chromium|firefox|webkit|chrome|msedge|safari|ios|android> [folder of the built site] */
import { execFileSync } from 'node:child_process'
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

/** A tab of a running Chrome, through its debugging port. It opens a new connection when the old one closes. */
function chromeTab(debugging, openChrome) {
  const errors = []
  let socket, loaded, id = 0
  const waiting = new Map()
  const connect = async () => {
    if (socket?.readyState === WebSocket.OPEN) return
    let tab
    for (let tries = 0; !tab; tries++) {
      if (tries % 10 === 0) await openChrome()
      tab = await fetch(`${debugging}/json`).then(list => list.json()).then(list => list.find(({ type }) => type === 'page'), () => undefined)
      if (!tab && tries === 40) throw new Error('Chrome did not open a tab')
      if (!tab) await sleep(1000)
    }
    socket = new WebSocket(tab.webSocketDebuggerUrl)
    socket.onmessage = ({ data }) => {
      const message = JSON.parse(data)
      if (message.id) waiting.get(message.id)?.(message)
      if (message.method === 'Page.loadEventFired') loaded?.()
      if (message.method === 'Runtime.exceptionThrown') {
        const { text, exception } = message.params.exceptionDetails
        errors.push(`script error: ${exception?.description?.split('\n')[0] ?? text}`)
      }
    }
    socket.onclose = () => { for (const answer of waiting.values()) answer({ error: { message: 'Chrome closed the tab' } }) }
    await new Promise((done, fail) => { socket.onopen = done; socket.onerror = () => fail(new Error('could not connect to Chrome')) })
    await send('Page.enable')
    await send('Runtime.enable')
  }
  const send = (method, params = {}) => new Promise((done, fail) => {
    const call = ++id
    const timer = setTimeout(() => waiting.get(call)?.({ error: { message: `${method} took too long` } }), 90_000)
    waiting.set(call, ({ result, error }) => {
      clearTimeout(timer)
      waiting.delete(call)
      if (error) fail(new Error(error.message))
      else done(result)
    })
    socket.send(JSON.stringify({ id: call, method, params }))
  })
  return {
    errors,
    connect,
    goto: async path => {
      await connect()
      const load = new Promise((done, fail) => {
        const timer = setTimeout(() => fail(new Error('the page did not finish loading')), 60_000)
        loaded = () => { clearTimeout(timer); done() }
      })
      load.catch(() => {})
      const { errorText } = await send('Page.navigate', { url: site + path })
      if (errorText) throw new Error(errorText)
      await load
    },
    run: async (action, ...args) => {
      const { result, exceptionDetails } = await send('Runtime.evaluate', { expression: `(${action}).apply(null, ${JSON.stringify(args)})`, awaitPromise: true, returnByValue: true })
      if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text)
      return result.value
    },
    wait: sleep,
    screenshot: async name => writeFileSync(`${shots}/${name}.png`, (await send('Page.captureScreenshot')).data, 'base64'),
  }
}

async function android() {
  const adb = (...command) => execFileSync('adb', command, { encoding: 'utf8' })
  adb('shell', 'am set-debug-app --persistent com.android.chrome')
  adb('shell', 'echo "_ --disable-fre --no-first-run --no-default-browser-check" > /data/local/tmp/chrome-command-line')
  adb('shell', 'am force-stop com.android.chrome')
  adb('forward', 'tcp:9222', 'localabstract:chrome_devtools_remote')
  const tab = chromeTab('http://localhost:9222', () => adb('shell', 'am start -a android.intent.action.VIEW -d about:blank com.android.chrome'))
  await tab.connect()
  console.log('android', await tab.run(() => navigator.userAgent))
  await checkAll(tab, 'android-phone')
  // Tells a crash of Chrome apart from a problem on a page.
  if (failures) console.log(adb('logcat', '-b', 'crash', '-d', '-t', '60'))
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
  // A simulated iPhone can be slow to open Safari the first few times.
  const start = async tries => {
    try {
      return await call('POST', '/session', { capabilities: { alwaysMatch: capabilities } })
    } catch (error) {
      if (tries === 1) throw error
      console.log(`trying again: ${error.message}`)
      await sleep(15_000)
      return start(tries - 1)
    }
  }
  const { sessionId, capabilities: actual } = await start(4)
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
