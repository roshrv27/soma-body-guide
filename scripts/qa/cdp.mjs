// Minimal Chrome DevTools Protocol driver for the SOMA QA scripts.
// Requires Chrome running with --remote-debugging-port=9222 (override with CDP_URL).
const CDP = process.env.CDP_URL || 'http://127.0.0.1:9222'
const version = await (await fetch(`${CDP}/json/version`)).json()
const ws = new WebSocket(version.webSocketDebuggerUrl)
let id = 0
const pending = new Map()
let sessionId = null
const consoleErrors = []
let loadResolver = null

function send(method, params = {}, session = sessionId) {
  return new Promise((resolve, reject) => {
    const mid = ++id
    pending.set(mid, { resolve, reject })
    ws.send(JSON.stringify({ id: mid, method, params, ...(session ? { sessionId: session } : {}) }))
  })
}

ws.onmessage = (ev) => {
  const m = JSON.parse(ev.data)
  if (m.id && pending.has(m.id)) {
    const p = pending.get(m.id)
    pending.delete(m.id)
    if (m.error) p.reject(new Error(JSON.stringify(m.error)))
    else p.resolve(m.result)
  } else if (m.method) {
    if (m.method === 'Runtime.exceptionThrown') consoleErrors.push(m.params.exceptionDetails?.exception?.description || m.params.exceptionDetails?.text)
    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') consoleErrors.push(m.params.args.map((a) => a.value ?? a.description).join(' '))
    if (m.method === 'Page.loadEventFired' && loadResolver) {
      const r = loadResolver
      loadResolver = null
      r()
    }
  }
}
await new Promise((r) => (ws.onopen = r))
const { targetId } = await send('Target.createTarget', { url: 'about:blank' }, null)
const { sessionId: sid } = await send('Target.attachToTarget', { targetId, flatten: true }, null)
sessionId = sid
await send('Page.enable')
await send('Runtime.enable')

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function metrics(w, h, mobile = false) {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile })
}

async function goto(url) {
  const loaded = new Promise((resolve) => {
    loadResolver = resolve
    setTimeout(resolve, 6000)
  })
  await send('Page.navigate', { url })
  await loaded
  await sleep(700)
}

async function evaluate(expression) {
  const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })
  if (r.exceptionDetails) throw new Error('eval error: ' + JSON.stringify(r.exceptionDetails.exception?.description || r.exceptionDetails.text))
  return r.result.value
}

async function click(selector) {
  const ok = await evaluate(`(() => { const el = document.querySelector(${JSON.stringify(selector)}); if (!el) return false; el.click(); return true })()`)
  if (!ok) throw new Error('click: not found ' + selector)
  await sleep(350)
}

async function clickText(selector, text) {
  const ok = await evaluate(`(() => { const els = [...document.querySelectorAll(${JSON.stringify(selector)})]; const el = els.find(e => e.textContent.includes(${JSON.stringify(text)})); if (!el) return false; el.click(); return true })()`)
  if (!ok) throw new Error('clickText: not found ' + selector + ' / ' + text)
  await sleep(350)
}

async function typeInto(selector, text) {
  await evaluate(`(() => { const el = document.querySelector(${JSON.stringify(selector)}); if (el) el.focus(); })()`)
  await send('Input.insertText', { text })
  await sleep(400)
}

async function pressKey(key, code, opts = {}) {
  const base = { key, code, windowsVirtualKeyCode: opts.vk ?? 0, ...(opts.modifiers ? { modifiers: opts.modifiers } : {}) }
  await send('Input.dispatchKeyEvent', { type: 'keyDown', ...base })
  if (key.length === 1) await send('Input.dispatchKeyEvent', { type: 'char', text: key, ...base })
  await send('Input.dispatchKeyEvent', { type: 'keyUp', ...base })
  await sleep(350)
}

async function screenshot(path, full = false) {
  const fs = await import('node:fs')
  const pathMod = await import('node:path')
  fs.mkdirSync(pathMod.dirname(path), { recursive: true })
  let params = { format: 'png', fromSurface: true }
  if (full) {
    const { cssContentSize } = await send('Page.getLayoutMetrics')
    params = { format: 'png', fromSurface: true, captureBeyondViewport: true, clip: { x: 0, y: 0, width: cssContentSize.width, height: Math.min(cssContentSize.height, 16000), scale: 1 } }
  }
  const shot = await send('Page.captureScreenshot', params)
  fs.writeFileSync(path, Buffer.from(shot.data, 'base64'))
}

const results = []
function check(name, cond, detail = '') {
  results.push({ name, pass: !!cond, detail })
  console.log((cond ? 'PASS ' : 'FAIL ') + name + (detail ? ' — ' + detail : ''))
}

export { send, metrics, goto, evaluate, click, clickText, typeInto, pressKey, screenshot, sleep, consoleErrors, results, check, ws, targetId, sessionId }
