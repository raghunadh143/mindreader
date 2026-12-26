import { useEffect, useState } from 'react'
import { chime } from '../utils/store.js'
export function Reveal({ value, how, onDone, onReplay, sure = true }) {
  const [n, setN] = useState(3)
  useEffect(() => {
    if (n > 0) { const t = setTimeout(() => setN(n - 1), 700); return () => clearTimeout(t) }
    chime(); onDone(sure)
  }, [n])
  const [show, setShow] = useState(false)
  if (n > 0) return <div className="scan" aria-live="polite">🧠<p>Scanning… {n}</p></div>
  return <div className="reveal" aria-live="polite">
    {sure && <div className="confetti">✨🎉✨🎊✨</div>}
    <strong>{value}</strong>
    <button onClick={() => setShow(!show)}>How did I know?</button>
    {show && <p>{how}</p>}
    <button onClick={onReplay}>Play again</button>
  </div>
}
