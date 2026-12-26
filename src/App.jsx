import { useEffect, useState } from 'react'
import { GAMES } from './games/Games.jsx'
import { load, save } from './utils/store.js'

export default function App() {
  const [route, setRoute] = useState(location.hash.slice(1) || 'home')
  const [stats, setStats] = useState(load)
  const [run, setRun] = useState(0), [q, setQ] = useState(''), [cat, setCat] = useState('All')
  useEffect(() => { const f = () => { setRoute(location.hash.slice(1) || 'home'); scrollTo(0, 0) }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  useEffect(() => save(stats), [stats])
  const game = GAMES.find(g => g.id === route)
  useEffect(() => {
    document.title = `${game?.name || route} | Mind Reader`
    if (game) setStats(s => ({ ...s, played: { ...s.played, [game.id]: (s.played[game.id] || 0) + 1 }, recent: [game.id, ...s.recent.filter(x => x !== game.id)].slice(0, 3) }))
  }, [route, run])
  const done = sure => setStats(s => { const streak = sure ? s.streak + 1 : s.streak; return { ...s, completed: s.completed + 1, streak, best: Math.max(streak, s.best) } })
  const fav = GAMES.find(g => g.id === Object.entries(stats.played).sort((a, b) => b[1] - a[1])[0]?.[0])
  const card = g => <a className="glass" key={g.id} href={'#' + g.id}><span className="icon">{g.icon}</span><h3>{g.name}</h3><p>{g.desc}</p><small>{g.cat} · {g.level} · {g.time}</small><b>Play now →</b></a>

  return <>
    <nav>{[['home','Home'],['games','Mind Games'],['how','How It Works'],['about','About']].map(([h, t]) => <a key={h} href={'#' + h}>{t}</a>)}
      <button onClick={() => setStats({ ...stats, sound: !stats.sound })} aria-label="Toggle sound">{stats.sound ? '🔊' : '🔇'}</button></nav>
    <main key={route}>
      {game ? <section className="glass play"><a href="#games">← Back to games</a><h2>{game.icon} {game.name}</h2><game.C key={run} onDone={done} onReplay={() => setRun(run + 1)} /></section>
      : route === 'games' ? <>
        <h2>Mind Games</h2>
        <p>Completed: {stats.completed} · Best streak of certain reveals: {stats.best} · Favourite: {fav?.name || 'none yet'}</p>
        <h3>Featured</h3><div className="grid">{card(GAMES[0])}</div>
        {stats.recent.length > 0 && <p>Recently played: {stats.recent.map(id => <a key={id} href={'#' + id}> {GAMES.find(g => g.id === id)?.name} </a>)}</p>}
        <input placeholder="Search games" aria-label="Search games" value={q} onChange={e => setQ(e.target.value)} />
        {['All','Maths','Magic','Chance'].map(c => <button key={c} aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>)}
        <div className="grid">{GAMES.filter(g => (cat === 'All' || g.cat === cat) && g.name.toLowerCase().includes(q.toLowerCase())).map(card)}</div></>
      : route === 'how' ? <><h2>How It Works</h2><div className="grid">
        {[['Binary','13 = 8 + 4 + 1, so “yes” on those three cards reveals 13.'],['Number transformations','n → 2n → 2n+10 → n+5 → 5. Your number disappears.'],['Patterns','Re-dealing 21 cards squeezes yours into position 11.'],['Probability','A random pick from 6 colours wins about 17% of the time.'],['The illusion','Suspense and animation make simple maths feel psychic.']].map(([t, d]) => <div className="glass" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div></>
      : route === 'about' ? <><h2>Can a website really read your mind?</h2><p>No. This site uses maths tricks and playful guesses. It cannot access your thoughts, camera or microphone, and it sends none of your answers anywhere. Stats stay in your browser.</p></>
      : <header><div className="brain">🧠</div><small>● AI online (decorative)</small><h1>Think it. Feel it. I'll reveal it.</h1><p>Your thoughts are hidden. My predictions are not.</p>
        <a className="btn" href="#number">Start mind reading</a><a className="btn" href="#games">Explore the games</a><p>↓</p><div className="grid">{GAMES.slice(0, 3).map(card)}</div></header>}
    </main></>
}
