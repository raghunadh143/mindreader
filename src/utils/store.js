const KEY = 'mind-reader'
const blank = { played: {}, completed: 0, streak: 0, best: 0, recent: [], sound: true }
export function load() {
  try { return { ...blank, ...JSON.parse(localStorage.getItem(KEY)) } } catch { return { ...blank } }
}
export function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)) } catch {} }
let ctx
export function chime() {
  if (!load().sound) return
  ctx ||= new AudioContext()
  ;[440, 660, 880].forEach((f, i) => {
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + i * 0.12
    o.frequency.value = f; g.gain.setValueAtTime(0.1, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.3)
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 0.3)
  })
}
