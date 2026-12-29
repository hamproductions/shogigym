import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises'
import { statfsSync } from 'node:fs'
import { extname, resolve } from 'node:path'

const { chromium, webkit } = await import(process.env.PLAYWRIGHT_MODULE ?? 'playwright')
const fixed = process.env.SHOGI_EXPECT_FIXED === '1'
const phase = fixed ? 'after' : 'before'
const root = resolve('build/client')
const output = resolve('qa-results')
await mkdir(output, { recursive: true })
const types = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.wasm': 'application/wasm',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
}
const server = createServer(async (request, response) => {
  const path = new URL(request.url, 'http://localhost').pathname
  if (!path.startsWith('/shogigym/')) {
    response.writeHead(404)
    return response.end()
  }
  let file = resolve(root, decodeURIComponent(path.slice('/shogigym/'.length)))
  if (!file.startsWith(root + '/')) {
    response.writeHead(403)
    return response.end()
  }
  try {
    if ((await stat(file)).isDirectory()) file = resolve(file, 'index.html')
    await stat(file)
  } catch {
    file = resolve(root, 'index.html')
  }
  try {
    response.writeHead(200, {
      'content-type': types[extname(file)] ?? 'application/octet-stream',
      'cross-origin-opener-policy': 'same-origin',
      'cross-origin-embedder-policy': 'require-corp',
    })
    response.end(await readFile(file))
  } catch {
    response.writeHead(404)
    response.end()
  }
})
await new Promise((done) => server.listen(0, '127.0.0.1', done))
const base = `http://127.0.0.1:${server.address().port}/shogigym/`
const saved = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('joseki-practice:taikyoku:v1') ?? 'null'))
let activeText
const ready = (page, count) =>
  page.waitForFunction(
    ({ n, label, ply }) => {
      const state = JSON.parse(localStorage.getItem('joseki-practice:taikyoku:v1') ?? 'null')
      const toolbar = document.querySelector('.app-modebar')
      const button = [...(toolbar?.querySelectorAll('button') ?? [])].find((element) => element.textContent.trim() === label)
      return state?.moves.length === n && state.cursor === n && toolbar?.textContent.includes(ply) && button && !button.disabled
    },
    { n: count, label: activeText.taikyoku.new, ply: activeText.taikyoku.ply.replace('{{n}}', String(count)) },
    { timeout: 30000 },
  )
const texts = {
  en: JSON.parse(await readFile('src/locales/en.json', 'utf8')),
  ja: JSON.parse(await readFile('src/locales/ja.json', 'utf8')),
}
const diagnostic = process.env.SHOGI_DIAGNOSTIC === '1'
const results = { at: new Date().toISOString(), phase, diagnostic, cases: [] }
let browser
try {
  for (const engine of ['WebKit', 'Chromium']) {
    browser =
      engine === 'WebKit'
        ? await webkit.launch({ headless: true })
        : await chromium.launch({ headless: true, args: ['--use-mock-keychain', '--password-store=basic', '--mute-audio'] })
    for (const lang of diagnostic ? ['ja'] : ['ja', 'en']) {
      const text = texts[lang]
      activeText = text
      const sizes =
        fixed && !diagnostic
          ? [
              [390, 844],
              [844, 390],
              [768, 1024],
            ]
          : [[390, 844]]
      for (const [width, height] of sizes) {
        const disk = statfsSync(process.cwd())
        if (process.env.CI !== 'true' && disk.bavail * disk.bsize < 10 * 2 ** 30) throw new Error('Disk below 10 GiB')
        const context = await browser.newContext({ viewport: { width, height }, isMobile: true, hasTouch: true, locale: lang === 'ja' ? 'ja-JP' : 'en-US' })
        let engineGate = Promise.resolve()
        let releaseEngine = () => {}
        await context.route('**/*', async (route) => {
          const url = new URL(route.request().url())
          if (url.origin !== new URL(base).origin) return route.abort()
          if (engine === 'WebKit' && url.pathname.endsWith('/taikyoku/worker.js')) await engineGate
          return route.continue()
        })
        await context.addInitScript(
          (language) =>
            localStorage.setItem(
              'joseki-practice:settings:v1',
              JSON.stringify({ lang: language, assist: false, sound: false, voice: false, roomSound: false }),
            ),
          lang,
        )
        const page = await context.newPage()
        const navigate = async (reload = false) => {
          if (engine === 'WebKit')
            engineGate = new Promise((done) => {
              releaseEngine = done
            })
          if (reload) await page.reload({ waitUntil: 'domcontentloaded' })
          else await page.goto(new URL('taikyoku', base).href, { waitUntil: 'domcontentloaded' })
          if (engine === 'WebKit') {
            await page.locator('button[data-tool="view"]').waitFor()
            const view = page.getByRole('button', { name: '3D', exact: true })
            if (await view.isVisible()) await view.click()
            await page.getByRole('button', { name: '2D', exact: true }).waitFor()
            releaseEngine()
          }
        }
        page.setDefaultTimeout(15000)
        const item = {
          engine,
          version: browser.version(),
          lang,
          width,
          height,
          rendering: engine === 'WebKit' ? 'native 2D map' : '3D',
          errors: [],
          console: [],
        }
        results.cases.push(item)
        page.on('pageerror', (error) => item.errors.push(error.message))
        page.on('console', (message) => {
          if (message.type() === 'error' || message.type() === 'warning') item.console.push(message.text())
        })
        try {
          await navigate()
          await ready(page, 0)
          if (engine === 'WebKit')
            assert.equal(await page.locator('.app-board-scene canvas').evaluateAll((elements) => elements.some((canvas) => !!canvas.getContext('2d'))), true)
          if (fixed) {
            await page.getByRole('button', { name: text.taikyoku.new, exact: true }).tap()
            await ready(page, 0)
            assert.equal(await page.getByRole('alertdialog').count(), 0)
          }
          await page.keyboard.press('Meta+k')
          await page.getByRole('dialog').locator('li button').nth(5).click()
          await ready(page, 2)
          if (engine === 'WebKit') {
            const rendering = await page.waitForFunction(
              () => {
                const error = document.querySelector('.app-board-scene [role="alert"]')?.textContent
                if (error) return { unavailableSprites: error }
                const progress = [...document.querySelectorAll('[role="status"]')].find((element) => /\d+\s*\/\s*\d+/.test(element.textContent))
                return !progress || !progress.getClientRects().length ? { ready: true } : false
              },
              undefined,
              { timeout: 60000 },
            )
            item.spriteRendering = await rendering.jsonValue()
            if (item.spriteRendering.unavailableSprites)
              assert.equal(
                item.console.some((message) => message.includes('getShaderPrecisionFormat')),
                true,
              )
          } else {
            await page
              .getByRole('status')
              .filter({ hasText: /\d+\s*\/\s*\d+/ })
              .waitFor({ state: 'hidden', timeout: 60000 })
          }
          item.match = await saved(page)
          item.toolbar = await page.locator('.app-modebar').ariaSnapshot()
          await page.screenshot({ path: resolve(output, `${phase}-${engine}-${lang}-${width}-match.png`) })
          const newButton = page
            .locator('.app-modebar button')
            .filter({ has: page.locator('svg') })
            .filter({ hasText: text.taikyoku.new })
            .first()
          if (fixed) {
            assert.equal(await page.getByRole('button', { name: text.taikyoku.undo, exact: true }).count(), 1)
            assert.equal(await page.getByRole('button', { name: new RegExp(`^(${text.app.hideThePanel}|${text.app.showThePanel})$`) }).count(), 1)
            await page.getByRole('button', { name: text.taikyoku.new, exact: true }).tap()
          } else await newButton.click()
          if (!fixed) {
            await ready(page, 0)
            item.unconfirmedReset = (await page.getByRole('alertdialog').count()) === 0
            assert.equal(item.unconfirmedReset, true)
          } else {
            const dialog = page.getByRole('alertdialog')
            await dialog.waitFor()
            item.focusOnKeep = await dialog
              .getByRole('button', { name: text.app.keepPlaying, exact: true })
              .evaluate((element) => element === document.activeElement)
            assert.equal(item.focusOnKeep, true)
            await page.keyboard.press('h')
            item.hudShortcutBlocked = !(await page.locator('.app-shell').getAttribute('data-fs'))
            if (!item.hudShortcutBlocked) await page.keyboard.press('h')
            await page.keyboard.press('Tab')
            assert.equal(await dialog.evaluate((element) => element.contains(document.activeElement)), true)
            await page.keyboard.press('Home')
            assert.equal((await saved(page)).cursor, 2)
            await page.screenshot({ path: resolve(output, `${phase}-${engine}-${lang}-${width}-confirmation.png`) })
            await page.keyboard.press('Escape')
            await dialog.waitFor({ state: 'hidden' })
            await page.waitForFunction((label) => document.activeElement?.getAttribute('aria-label') === label, text.taikyoku.new)
            assert.equal(
              await page.getByRole('button', { name: text.taikyoku.new, exact: true }).evaluate((element) => element === document.activeElement),
              true,
            )
            assert.deepEqual((await saved(page)).moves, item.match.moves)
            await page.getByRole('button', { name: text.taikyoku.new, exact: true }).tap()
            await dialog.getByRole('button', { name: text.app.keepPlaying, exact: true }).click()
            assert.deepEqual((await saved(page)).moves, item.match.moves)
            await page.keyboard.press('Home')
            await page.waitForFunction(() => JSON.parse(localStorage.getItem('joseki-practice:taikyoku:v1')).cursor === 0)
            await page.keyboard.press('Meta+k')
            await page.getByRole('dialog').locator('li button').first().click()
            await dialog.waitFor()
            await page.keyboard.press('Escape')
            await dialog.waitFor({ state: 'hidden' })
            assert.deepEqual((await saved(page)).moves, item.match.moves)
            await page.keyboard.press('End')
            await ready(page, 2)
            await navigate(true)
            await ready(page, 2)
            assert.deepEqual((await saved(page)).moves, item.match.moves)
            await page.getByRole('button', { name: text.taikyoku.new, exact: true }).focus()
            await page.keyboard.press('Enter')
            await dialog.waitFor()
            await page.waitForTimeout(300)
            await dialog.getByRole('button', { name: text.app.yesStartNew, exact: true }).click()
            await ready(page, 0)
            item.confirmedReset = true
          }
          item.final = await saved(page)
          assert.deepEqual(item.errors, [])
          item.pass = true
        } catch (error) {
          item.error = error.stack
          item.failureText = await page
            .locator('body')
            .textContent()
            .catch(() => null)
          item.failureState = await saved(page).catch(() => null)
          item.activeElement = await page.evaluate(() => document.activeElement?.outerHTML).catch(() => null)
          await page.screenshot({ path: resolve(output, `${phase}-${engine}-${lang}-${width}-failed.png`) }).catch(() => {})
        } finally {
          releaseEngine()
          await context.close()
        }
        console.log(JSON.stringify(item))
      }
    }
    await browser.close()
    browser = undefined
  }
} finally {
  await browser?.close()
  server.close()
  await writeFile(resolve(output, `${phase}-runtime.json`), JSON.stringify(results, null, 2) + '\n')
}
assert.equal(
  results.cases.every((item) => item.pass && item.hudShortcutBlocked !== false),
  true,
)
