import { useEffect, useRef, useState } from 'react'
import { birthday } from './script.js'

const month = birthday.toLocaleDateString('id-ID', { month: 'long' })
const year = birthday.getFullYear()
const day = birthday.getDate()

function Music() {
  const audio = useRef(null)
  const [playing, setPlaying] = useState(false)
  useEffect(() => () => { audio.current?.close() }, [])

  async function toggle() {
    if (!audio.current) {
      const ctx = new AudioContext()
      audio.current = ctx
      const volume = ctx.createGain()
      volume.gain.value = 0.026
      volume.connect(ctx.destination)
      for (const frequency of [196, 246.94, 293.66, 440]) {
        const tone = ctx.createOscillator()
        tone.frequency.value = frequency
        tone.connect(volume)
        tone.start()
      }
      const wave = ctx.createOscillator()
      const depth = ctx.createGain()
      wave.frequency.value = 0.12
      depth.gain.value = 0.016
      wave.connect(depth).connect(volume.gain)
      wave.start()
    }
    if (playing) await audio.current.suspend()
    else await audio.current.resume()
    setPlaying(audio.current.state === 'running')
  }

  return <button className="music" aria-pressed={playing} onClick={toggle}>
    <span aria-hidden="true">{[8, 16, 22, 13, 7].map(h => <i key={h} style={{ height: h }} />)}</span>
    Musik {playing ? 'aktif' : 'mati'}
  </button>
}

function Cake() {
  return <svg className="cake" viewBox="0 0 300 190" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
    <defs><path id="spark" d="M0 -12 Q1 0 9 0 Q1 0 0 12 Q-1 0 -9 0 Q-1 0 0 -12Z" fill="currentColor" /></defs>
    <g opacity=".56" strokeWidth="1">
      {Array.from({ length: 25 }, (_, i) => <path key={i} transform={`rotate(${i * 9 - 108} 150 117)`} d={`M150 24v-${i % 3 === 0 ? 18 : 7}`} />)}
    </g>
    <use href="#spark" x="63" y="62" /><use href="#spark" x="233" y="43" /><use href="#spark" x="247" y="119" />
    <ellipse cx="150" cy="159" rx="102" ry="17" />
    <path fill="var(--navy)" d="M77 100v55a73 14 0 0 0 146 0v-55Z" />
    <path d="M77 144a73 14 0 0 0 146 0M77 150a73 14 0 0 0 146 0" />
    <path fill="var(--ink)" d="M77 100v14q12 20 27 6q13 22 30 5q16 22 32 0q17 17 30-5q15 14 27-6v-14" />
    <ellipse cx="150" cy="100" rx="73" ry="14" fill="var(--navy)" />
    {[-32, 0, 32].map(x => <g key={x} transform={`translate(${150 + x} ${x ? 99 : 92})`}>
      <rect x="-5" y="-36" width="10" height="36" rx="2" fill="var(--ink)" />
      <path d="M-5 -22l10 -9M-5 -11l10 -9M-5 -1l10 -9M0 -36v-5" />
      <path className="flame" fill="currentColor" d="M0 -42C-12 -45 1 -56 0 -62C9 -50 7 -44 0 -42Z" />
    </g>)}
  </svg>
}

function Gift({ onOpen }) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    const timer = setTimeout(onOpen, 1250)
    return () => clearTimeout(timer)
  }, [open, onOpen])
  return <>
    <h1>Ada sesuatu <em>buat kamu.</em></h1>
    <button className={`gift ${open ? 'open' : ''}`} disabled={open} aria-label="Buka kado" onClick={() => setOpen(true)}>
      <span className="lid" />
      {open && Array.from({ length: 32 }, (_, i) => <i key={i} style={{ transform: `rotate(${i * 11.25}deg) translateY(-${95 + i % 4 * 22}px)` }} />)}
    </button>
    <p>Ketuk kotaknya untuk membuka kado.</p>
  </>
}

function Calendar() {
  const m = birthday.getMonth()
  const offset = new Date(year, m, 1).getDay()
  const count = new Date(year, m + 1, 0).getDate()
  return <>
    <h1>{month} <em>{year}</em></h1>
    <div className="calendar">
      {['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].map(d => <small key={d}>{d}</small>)}
      {Array.from({ length: count }, (_, i) => <span key={i} style={i === 0 ? { gridColumnStart: offset + 1 } : undefined} aria-label={i + 1 === day ? `Ulang tahun tanggal ${day}` : undefined}>{i + 1}</span>)}
    </div>
    <p>Maaf ya, kadonya telat.<br />Tapi doaku selalu yang terbaik buat kamu.</p>
  </>
}

export { Cake, Calendar, Gift, Music }
