import { useEffect, useState } from 'react'
import { Cake, Calendar, Gift, Music } from '../main.jsx'
import Love from './Love.jsx'
import { birthday, name } from '../script.js'
import './App.css'

const chapters = ['Pembuka', 'Hadiah', 'Kalender', 'Pesan', 'Penutup']
const number = n => String(n).padStart(2, '0')
const date = birthday.toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })

function currentPage() {
  if (!location.hash && location.pathname.endsWith('/love.html')) return chapters.indexOf('Pesan')
  return Math.max(0, chapters.findIndex(title => `#${title.toLowerCase()}` === location.hash))
}

function Opening() {
  return <>
    <Cake />
    <time className="date">{date}</time>
    <h1>Happy Birthday,<br /><em>{name}</em></h1>
    <p>Udah nambah umur aja nih…<br />Semoga semua doamu terkabul, ya.</p>
    <a className="action" href="#hadiah">Lihat hadiah <span>→</span></a>
  </>
}

function Closing() {
  return <>
    <div className="star" aria-hidden="true">✦</div>
    <h1>Kamu itu <em>berharga.</em></h1>
    <p>Semoga hidup selalu lembut ke kamu.<br />Tetap jadi versi terbaik dari dirimu sendiri.</p>
    <address>— dari seseorang yang peduli</address>
    <a className="action" href="#pembuka">Baca ulang ↺</a>
  </>
}

export default function App() {
  const [page, setPage] = useState(currentPage)
  useEffect(() => {
    document.title = `Happy Birthday, ${name}!`
    const navigate = () => {
      setPage(currentPage())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])

  return <div className="frame">
    <header>
      <a href="#pembuka"><b aria-hidden="true">✴</b> Birthday Edition</a>
      <Music />
    </header>
    <main key={page} aria-label={chapters[page]}>
      {page === 0 && <Opening />}
      {page === 1 && <Gift onOpen={() => { location.hash = 'kalender' }} />}
      {page === 2 && <><Calendar /><a className="action" href="#pesan">Buka pesan →</a></>}
      {page === 3 && <Love />}
      {page === 4 && <Closing />}
    </main>
    <footer>
      <span>{number(page + 1)} / {number(chapters.length)}</span>
      <nav aria-label="Bagian ucapan">
        {chapters.map((title, i) => <a key={title} href={`#${title.toLowerCase()}`} aria-label={title} title={title} aria-current={page === i ? 'step' : undefined} />)}
      </nav>
      <span>{chapters[page]}</span>
    </footer>
  </div>
}
