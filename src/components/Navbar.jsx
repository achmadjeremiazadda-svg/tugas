import { useEffect, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X, MapPin } from 'lucide-react'
import Button from './Button'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const links = [['/', 'Home'], ['/destinasi', 'Destinasi'], ['/paket', 'Paket Wisata'], ['/tentang', 'Tentang Kami']]
  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark"><MapPin size={21} /></span>
          <span>Jelajah <b>Jateng</b></span>
        </Link>
        <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Navigasi utama">
          {links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}>{label}</NavLink>)}
          <Button to="/destinasi" className="nav-explore" icon={false}>Explore</Button>
        </nav>
        <button className="menu-button" onClick={() => setOpen(!open)} aria-label={open ? 'Tutup menu' : 'Buka menu'}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}
