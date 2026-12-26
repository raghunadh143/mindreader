import { useState } from 'react'
import { Reveal } from './shared.jsx'
const pick = a => a[Math.floor(Math.random() * a.length)]

function Number_(p) {
  const [go, setGo] = useState(false)
  if (go) return <Reveal {...p} value="5" how="(2n + 10) ÷ 2 − n = 5. Your number n cancels out." />
  return <><ol><li>Think of a number from 1 to 100.</li><li>Multiply it by 2.</li><li>Add 10.</li><li>Divide by 2.</li><li>Subtract your original number.</li></ol>
    <button onClick={() => setGo(true)}>Reveal my thought</button></>
}

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']
function Birthday(p) {
  const [v, setV] = useState(''), [res, setRes] = useState(null), [err, setErr] = useState('')
  if (res) return <Reveal {...p} value={res} how="The steps give 100 × month + day + 165. Subtracting 165 leaves month and day side by side." />
  const go = () => {
    const x = Number(v) - 165, m = Math.floor(x / 100), d = x % 100
    const max = [31,29,31,30,31,30,31,31,30,31,30,31][m - 1]
    if (!Number.isInteger(x) || !max || d < 1 || d > max) return setErr("That doesn't give a real date. Check your arithmetic.")
    setRes(`${d} ${MONTHS[m - 1]}`)
  }
  return <><ol><li>Take your birth month number.</li><li>× 5</li><li>+ 6</li><li>× 4</li><li>+ 9</li><li>× 5</li><li>+ your birth day</li></ol>
    <input type="number" aria-label="Final result" placeholder="Final result" value={v} onChange={e => { setV(e.target.value); setErr('') }} />
    <button onClick={go}>Predict</button><p role="alert">{err}</p></>
}

function Secret(p) {
  const [i, setI] = useState(0), [sum, setSum] = useState(0)
  if (i === 6) return sum ? <Reveal {...p} value={sum} how="Each card is one binary bit. I added the first number on every card you said yes to." />
    : <><p>No cards means no number from 1 to 63.</p><button onClick={p.onReplay}>Try again</button></>
  const bit = 1 << i
  const answer = yes => { if (yes) setSum(sum + bit); setI(i + 1) }
  return <><p>Think of a number 1–63. Is it on card {i + 1} of 6?</p>
    <div className="nums">{Array.from({ length: 63 }, (_, k) => k + 1).filter(n => n & bit).map(n => <span key={n}>{n}</span>)}</div>
    <button onClick={() => answer(true)}>Yes</button><button onClick={() => answer(false)}>No</button></>
}

const COLORS = ['crimson','orange','gold','limegreen','deepskyblue','blueviolet']
function Color(p) {
  const [c, setC] = useState(null)
  if (c) return <Reveal {...p} sure={false} value={<span style={{ color: c }}>{c}</span>} how="Pure chance: a random guess, right about 1 time in 6." />
  return <><p>Think of one colour. This one is a game of chance.</p>
    <div className="row">{COLORS.map(x => <i key={x} className="swatch" style={{ background: x }} title={x} />)}</div>
    <button onClick={() => setC(pick(COLORS))}>Predict my colour</button></>
}

const DECK = ['♠','♥','♦','♣'].flatMap(s => ['A','2','3','4','5','6','7','8','9','10','J','Q','K'].map(r => r + s))
function Cards(p) {
  const [cards, setCards] = useState(() => [...DECK].sort(() => Math.random() - 0.5).slice(0, 21))
  const [round, setRound] = useState(0)
  if (round === 3) return <Reveal {...p} value={cards[10]} how="The 21-card trick: putting your pile in the middle three times forces your card to position 11." />
  const piles = [0, 1, 2].map(k => cards.filter((_, i) => i % 3 === k))
  const choose = k => { setCards([...piles[(k + 1) % 3], ...piles[k], ...piles[(k + 2) % 3]]); setRound(round + 1) }
  return <><p>Remember one card. Which pile is it in? (Round {round + 1} of 3)</p>
    <div className="piles" key={round}>{piles.map((pile, k) => <button key={k} onClick={() => choose(k)} aria-label={`Pile ${k + 1}: ${pile.join(' ')}`}>
      {pile.map(c => <span key={c} className={/[♥♦]/.test(c) ? 'card red' : 'card'}>{c}</span>)}</button>)}</div></>
}

const THOUGHTS = [['an animal','Elephant'],['a number from 1 to 10','7'],['a country starting with D','Denmark'],['a colour','Blue'],['a tool','Hammer']]
function Thought(p) {
  const [[q, a]] = useState(() => pick(THOUGHTS)), [go, setGo] = useState(false)
  if (go) return <Reveal {...p} sure={false} value={a} how="A playful guess: I chose an answer many people think of first." />
  return <><p>Think of {q}. Don't overthink it.</p><button onClick={() => setGo(true)}>Read my thought</button></>
}

export const GAMES = [
  { id: 'number', icon: '🔮', name: 'Number Mind Reader', cat: 'Maths', level: 'Easy', time: '1 min', desc: 'Do some sums; I know the answer.', C: Number_ },
  { id: 'birthday', icon: '🎂', name: 'Birthday Predictor', cat: 'Maths', level: 'Medium', time: '2 min', desc: 'Your birthday, hidden in a number.', C: Birthday },
  { id: 'secret', icon: '🕵️', name: 'Secret Number Detector', cat: 'Maths', level: 'Easy', time: '2 min', desc: 'Six cards find your number.', C: Secret },
  { id: 'color', icon: '🎨', name: 'Color Mind Reader', cat: 'Chance', level: 'Easy', time: '1 min', desc: 'Can I guess your colour?', C: Color },
  { id: 'cards', icon: '🃏', name: 'Magic Card Prediction', cat: 'Magic', level: 'Medium', time: '2 min', desc: 'Pick a card. Keep it secret.', C: Cards },
  { id: 'thought', icon: '💭', name: 'Random Thought Challenge', cat: 'Chance', level: 'Easy', time: '1 min', desc: 'A quick psychological guess.', C: Thought },
]
