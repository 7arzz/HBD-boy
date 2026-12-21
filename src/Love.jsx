import { useEffect, useRef, useState } from 'react'
import { messages, name } from '../script.js'
import './Love.css'

function BirthdayHeart() {
  const [replay, setReplay] = useState(0)
  return <button className="birthday-heart" onClick={() => setReplay(n => n + 1)} aria-label="Putar ulang animasi hati" title="Putar ulang animasi hati">
    <svg key={replay} viewBox="0 0 320 260" aria-hidden="true">
      <path id="heart-outline" pathLength="1" d="M160 238 C135 213 24 146 24 80 C24 9 119 1 160 65 C201 1 296 9 296 80 C296 146 185 213 160 238Z" />
      <text className="heart-type"><textPath href="#heart-outline" textLength="795">{'HBD ✦ '.repeat(16)}</textPath></text>
      <text x="160" y="132" textAnchor="middle" className="heart-star">✦</text>
      {Array.from({ length: 18 }, (_, i) => <text className="rain" key={i} x={10 + (i * 83) % 300} y="0" style={{ animationDelay: `${i * 90}ms` }}>✧</text>)}
    </svg>
  </button>
}

export default function Love() {
  const [index, setIndex] = useState(0)
  const start = useRef(null)
  const last = index === messages.length - 1

  function move(delta) {
    setIndex(i => Math.max(0, Math.min(messages.length - 1, i + delta)))
  }

  useEffect(() => {
    function onKey(event) {
      if (event.altKey || event.ctrlKey || event.metaKey) return
      if (event.key === 'ArrowRight') move(1)
      if (event.key === 'ArrowLeft') move(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  function swipe(event) {
    if (start.current === null) return
    const dx = event.clientX - start.current
    start.current = null
    if (Math.abs(dx) > 45) move(dx < 0 ? 1 : -1)
  }

  return <section className="love" aria-label={`Pesan untuk ${name}`}>
    <BirthdayHeart />
    <article className="letter" onPointerDown={event => {
      start.current = event.clientX
      event.currentTarget.setPointerCapture(event.pointerId)
    }} onPointerUp={swipe} onPointerCancel={() => { start.current = null }}>
      <div className="date">Pesan {String(index + 1).padStart(2, '0')} / {messages.length}</div>
      <blockquote aria-live="polite" aria-atomic="true"><span key={index}>{messages[index]}</span></blockquote>
      <progress value={index + 1} max={messages.length} aria-label="Progres membaca pesan" />
    </article>
    <div className="controls">
      <button disabled={!index} onClick={() => move(-1)} aria-label="Pesan sebelumnya">←</button>
      {last ? <a className="action" href="#penutup">Penutup →</a> : <button className="action" onClick={() => move(1)}>Berikutnya →</button>}
    </div>
    <a className="back-calendar" href="#kalender">Kembali ke kalender</a>
  </section>
}
