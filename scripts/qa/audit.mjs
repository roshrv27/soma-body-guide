// Route auditor: checks overflow, console errors, broken images, title + h1.
// Usage: node scripts/qa/audit.mjs <width> <height> <route> [route...]
//   e.g. node scripts/qa/audit.mjs 390 844 / /muscles /pain/chest /exercise/155
// Requires Chrome with --remote-debugging-port=9222 and the site running.
const [, , wArg = '1440', hArg = '1000', ...routes] = process.argv
const width = Number(wArg)
const height = Number(hArg)
const BASE = process.env.BASE_URL || 'http://localhost:5173'
const CDP = process.env.CDP_URL || 'http://127.0.0.1:9222'

const version = await (await fetch(`${CDP}/json/version`)).json()
const ws = new WebSocket(version.webSocketDebuggerUrl)
let id = 0
const pending = new Map()
const waiters = []
let sessionId = null
const consoleErrors = []
let navResolver = null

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
    if (m.method === 'Page.loadEventFired' && navResolver) {
      const r = navResolver
      navResolver = null
      r()
    }
  }
}
await new Promise((r) => (ws.onopen = r))
const { targetId } = await send('Target.createTarget', { url: 'about:blank' }, null)
const attached = await send('Target.attachToTarget', { targetId, flatten: true }, null)
sessionId = attached.sessionId
await send('Page.enable')
await send('Runtime.enable')
await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 600 })

let problems = 0
for (const route of routes) {
  consoleErrors.length = 0
  const loaded = new Promise((resolve) => {
    navResolver = resolve
    setTimeout(resolve, 6000)
  })
  await send('Page.navigate', { url: BASE + route })
  await loaded
  await new Promise((r) => setTimeout(r, 900))
  const ev = await send('Runtime.evaluate', {
    expression: `(() => {
      const de = document.documentElement
      const overflow = []
      if (de.scrollWidth > innerWidth + 1) {
        for (const el of document.querySelectorAll('body *')) {
          const r = el.getBoundingClientRect()
          if (r.right > innerWidth + 1 && r.width > 0 && r.height > 0 && getComputedStyle(el).position !== 'fixed') {
            overflow.push(el.tagName.toLowerCase() + '.' + String(el.className.baseVal ?? el.className).split(' ').slice(0, 2).join('.') + ' r=' + Math.round(r.right))
            if (overflow.length >= 6) break
          }
        }
      }
      const h1 = document.querySelector('h1')?.innerText?.replace(/\\s+/g, ' ').slice(0, 60) || '(no h1)'
      const broken = [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src)
      return JSON.stringify({ title: document.title.slice(0, 50), h1, sw: de.scrollWidth, iw: innerWidth, overflow, broken })
    })()`,
    returnByValue: true,
  })
  const d = JSON.parse(ev.result.value)
  const issues = [...(d.sw > d.iw + 1 ? ['overflow'] : []), ...d.overflow, ...d.broken.map((b) => 'broken ' + b), ...consoleErrors]
  if (issues.length) problems += 1
  console.log(`${issues.length ? 'FAIL' : 'PASS'}  ${route.padEnd(22)} h1="${d.h1}"  title="${d.title}"${issues.length ? '  → ' + issues.join(' | ') : ''}`)
}
await send('Target.closeTarget', { targetId }, null)
ws.close()
console.log(problems ? `\n${problems} route(s) need attention` : '\nAll routes clean')
process.exit(problems ? 1 : 0)
