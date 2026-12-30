/**
 * What every browser has to get right. `page` is a small adapter, so the same checks run in
 * Playwright, in Safari on a Mac or an iPhone simulator, and in Chrome on an Android emulator:
 * { goto(path), run(function, ...args), wait(ms), screenshot(name) }
 */

export const paths = [
  '/', '/osm-the-art-of-engineering', '/eco-economia-online', '/smartspanner', '/cpr-portuguese-resuscitation-council',
  '/nebulae-software', '/slagen-and-zonen', '/wisecrop', '/book-a-session',
]

/** These functions run inside the page, so they can only use what is in it. */
const inPage = {
  size: () => ({ width: innerWidth, height: innerHeight, scroll: document.documentElement.scrollHeight }),
  scrollTo: y => { scrollTo({ top: y, behavior: 'instant' }) },
  overflow: () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  title: () => {
    const heading = Array.from(document.querySelectorAll('h1')).find(element => element.offsetParent)
    return heading ? heading.textContent.trim() : ''
  },
  header: () => {
    const header = document.querySelector('.home-header')
    const next = Array.from(document.querySelectorAll('[data-name="Case Study Card"]')).find(element => element.offsetParent)
    const icons = Array.from(header.querySelectorAll('.home-header-actions a[aria-label]'), icon => icon.getBoundingClientRect())
    const photo = Array.from(header.querySelectorAll('.portrait img')).every(image => image.complete && image.naturalWidth > 0)
    return { height: header.offsetHeight, next: next ? next.getBoundingClientRect().top + scrollY : null, icons: icons.map(({ width, height }) => [width, height]), photo }
  },
  homeButton: () => {
    const button = Array.from(document.querySelectorAll('nav[data-name="Navigation"] a')).find(element => element.offsetParent || element.getClientRects().length)
    if (!button) return null
    const { left, right, top, bottom } = button.getBoundingClientRect()
    return { left, right, top, bottom, label: button.querySelector('p').getBoundingClientRect().width }
  },
  media: () => {
    const shown = selector => Array.from(document.querySelectorAll(selector)).filter(element => element.getClientRects().length)
    return {
      images: shown('img').filter(image => image.complete && !image.naturalWidth).map(image => image.currentSrc || image.src),
      videos: shown('video').filter(video => video.error).map(video => video.currentSrc + ' ' + video.error.message),
      ready: shown('video').filter(video => video.readyState > 1).length,
      count: shown('video').length,
    }
  },
  /** The site keeps videos still when motion is reduced or the tab is hidden, so a video is then tried directly. */
  still: () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'motion is reduced' : document.hidden ? 'the tab is hidden' : '',
  tryVideo: () => {
    const video = document.createElement('video')
    video.id = 'tried-video'
    video.muted = true
    video.playsInline = true
    video.preload = 'auto'
    video.src = `/videos/${document.querySelector('[data-portfolio-video]').dataset.portfolioVideo}.mp4`
    document.body.append(video)
    video.play().catch(error => { video.dataset.problem = error.message })
  },
  triedVideo: () => {
    const video = document.getElementById('tried-video')
    const result = { ready: video.readyState, network: video.networkState, error: video.error ? video.error.message || video.error.code : video.dataset.problem || '' }
    return result
  },
  compare: position => {
    const frame = Array.from(document.querySelectorAll('.compare')).find(element => element.getClientRects().length)
    if (!frame) return null
    const { left, top, width, height } = frame.getBoundingClientRect()
    if (position) frame.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: left + width * position, clientY: top + height / 2 }))
    return (frame.querySelector('.compare-line').getBoundingClientRect().left - left) / width
  },
  selection: () => {
    const words = Array.from(document.querySelectorAll('.selected-text')).filter(element => element.offsetParent)
    return [words.length, words.filter(word => word.dataset.selected).length]
  },
  /** Brings a word that was missed to the middle of the screen, as a reader would. */
  showMissed: skip => {
    const word = Array.from(document.querySelectorAll('.selected-text')).filter(element => element.offsetParent && !element.dataset.selected)[skip]
    if (word) word.scrollIntoView({ block: 'center', behavior: 'instant' })
    return word ? word.textContent : ''
  },
}

/** Reads a value until it is as expected, for slow test phones, and returns the last one read. */
async function settle(page, read, done, tries = 20) {
  let value = await read()
  for (let i = 0; i < tries && !done(value); i++) {
    await page.wait(400)
    value = await read()
  }
  return value
}

export async function checkPage(page, path, name) {
  const problems = []
  const expect = (passed, problem) => { if (!passed) problems.push(problem) }

  await page.goto(path)
  await page.wait(1500)
  const { width, height } = await page.run(inPage.size)
  expect(await settle(page, () => page.run(inPage.title), Boolean), 'no visible title')
  const file = `${name}-${path.slice(1) || 'home'}`
  await page.screenshot(file)

  if (path === '/') {
    const header = await page.run(inPage.header)
    expect(header.photo, 'the portrait did not load')
    expect(header.icons.length === 2 && header.icons.every(([w, h]) => w >= 40 && Math.abs(w - h) < 1), `the profile buttons are not round: ${header.icons.join(' / ')}`)
    if (width < 720) {
      expect(header.height >= 519, `the header is only ${header.height}px tall`)
      expect(header.next !== null && header.next < height, `the first project starts at ${header.next}px, below the ${height}px screen`)
    }
  } else {
    const small = width < 1140
    const start = await page.run(inPage.homeButton)
    expect(start, 'no Home button')
    if (start) {
      expect(start.left < 100 && start.top < 100, `the Home button is misplaced: ${JSON.stringify(start)}`)
      await page.run(inPage.scrollTo, 700)
      await page.wait(700)
      const down = await settle(page, () => page.run(inPage.homeButton), button => small ? button.label < 2 : button.label > 20, 10)
      if (small) await page.screenshot(`${file}-scrolled`)
      await page.run(inPage.scrollTo, 660)
      await page.wait(700)
      const up = await settle(page, () => page.run(inPage.homeButton), button => button.label > 20, 10)
      expect(small ? down.label < 2 : down.label > 20, `the Home label is ${down.label}px wide after scrolling down`)
      expect(up.label > 20, `the Home label is ${up.label}px wide after scrolling up`)
    }
  }

  // Walk down the page so that everything that loads or appears on scroll has its turn.
  let videos = 0
  let { scroll } = await page.run(inPage.size)
  for (let y = 0; y < scroll; y += Math.round(height * .6)) {
    await page.run(inPage.scrollTo, y)
    await page.wait(250)
    const media = await page.run(inPage.media)
    videos = Math.max(videos, media.ready)
    ;({ scroll } = await page.run(inPage.size))
  }
  await page.wait(1000)
  const media = await page.run(inPage.media)
  expect(!media.images.length, `images that did not load: ${media.images.join(', ')}`)
  expect(!media.videos.length, `videos with errors: ${media.videos.join(', ')}`)
  if (media.count && !Math.max(videos, media.ready)) {
    const still = await page.run(inPage.still)
    await page.run(inPage.tryVideo)
    const began = Date.now()
    const tried = await settle(page, () => page.run(inPage.triedVideo), video => video.ready > 1 || video.error, 75)
    const seconds = Math.round((Date.now() - began) / 1000)
    console.log(`note ${name} ${path} no video had started on the way down; one tried directly has ready state ${tried.ready} after ${seconds}s`)
    expect(still && tried.ready > 1, `none of the ${media.count} videos play (${still || 'nothing holds them back'}), and one tried directly gives ${JSON.stringify(tried)}`)
  }
  if (['/smartspanner', '/osm-the-art-of-engineering', '/cpr-portuguese-resuscitation-council', '/nebulae-software', '/slagen-and-zonen'].includes(path)) {
    await page.run(inPage.compare, .6)
    await page.wait(1000)
    const split = await page.run(inPage.compare)
    expect(split !== null && Math.abs(split - .6) < .02, `the comparison line is at ${split} after a click at 0.6`)
  }
  // The walk above can be too quick for a slow machine, so a missed word gets a second look, at a reader's pace.
  const missed = []
  for (let word; (word = await page.run(inPage.showMissed, missed.length));) {
    const [, before] = await page.run(inPage.selection)
    await page.wait(1500)
    const [, after] = await page.run(inPage.selection)
    if (after === before) missed.push(word)
  }
  expect(!missed.length, `highlighted words that were not selected: ${missed.join(', ')}`)
  const overflow = await page.run(inPage.overflow)
  expect(overflow <= 0, `the page is ${overflow}px too wide`)
  return problems
}
