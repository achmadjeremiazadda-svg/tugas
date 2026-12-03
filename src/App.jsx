import { useState } from 'react'
import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom'
import { MapPin, Clock, Ticket, Menu, X, ArrowRight, Star, MessageCircle, Landmark, Sparkles } from 'lucide-react'
import TicketBooking from './components/TicketBooking'
import Admin from './pages/Admin'
import Login from './pages/Login'

const destinations = [
  'Relief dan arca',
  'Sunrise matahari terbit',
  'Panorama perbukitan',
]

function HomePage({ onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [bookingOpen, setBookingOpen] = useState(false)

  if (bookingOpen) {
    return <TicketBooking onBack={() => setBookingOpen(false)} />
  }

  return (
    <>
      <header className="navbar">
        <div className="container nav-content">
          <a className="brand" href="#beranda" aria-label="Jelajah Jateng, kembali ke beranda">
            <span className="brand-mark"><MapPin size={20} /></span>
            <span>Jelajah <span className="brand-accent">Jateng</span></span>
          </a>

          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Buka menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

          <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Navigasi utama">
            <a href="#beranda" onClick={() => setMenuOpen(false)}>Beranda</a>
            <a href="#tentang" onClick={() => setMenuOpen(false)}>Tentang</a>
            <a href="#galeri" onClick={() => setMenuOpen(false)}>Galeri</a>
            <button className="outline-button logout-link" onClick={onLogout} type="button">Keluar</button>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="beranda">
          <div className="hero-image" role="img" aria-label="Foto Candi Borobudur">
            <div className="image-badge">
              <Landmark size={19} />
              <span><strong>Warisan Dunia</strong><br />UNESCO sejak 1991</span>
            </div>
            <div className="image-caption">
              <span>01</span>
              <div><small>Destinasi unggulan</small><strong>Magelang, Jawa Tengah</strong></div>
            </div>
          </div>

          <div className="hero-content">
            <div className="hero-panel">
              <span className="tag"><Sparkles size={14} /> Ikon budaya Indonesia</span>
              <h1>Temukan pesona<br /><span>Candi Borobudur.</span></h1>
              <p className="location"><MapPin size={17} /> Magelang, Jawa Tengah</p>
              <p className="description">
                Jelajahi mahakarya budaya yang menyimpan kisah di setiap relief,
                dengan panorama alam yang memukau.
              </p>
              <div className="hero-actions">
                <button className="primary-button" onClick={() => setBookingOpen(true)}>
                  Pesan Tiket <ArrowRight size={18} />
                </button>
                <a className="outline-button" href="#tentang">Lihat Detail</a>
              </div>
              <div className="hero-rating">
                <div className="rating-icon"><Star size={18} fill="currentColor" /></div>
                <div><strong>4.9</strong><span>Pengunjung merekomendasikan</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="container info-section" id="tentang">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Tentang Destinasi</span>
              <h2>Warisan budaya yang mempesona</h2>
            </div>
            <p>
              Borobudur merupakan situs warisan dunia yang dibangun pada abad ke-9
              dan terkenal dengan kisah Buddha yang tergambar pada reliefnya.
              Candi ini terdiri atas sembilan tingkatan, yaitu enam teras berbentuk
              bujur sangkar dan tiga teras melingkar di atasnya.
            </p>
          </div>

          <div className="feature-grid">
            <article className="feature-card">
              <div className="feature-icon"><Ticket /></div>
              <span>Harga Tiket</span>
              <strong>Rp50.000</strong>
              <small>Per orang</small>
            </article>
            <article className="feature-card">
              <div className="feature-icon"><Clock /></div>
              <span>Jam Kunjungan</span>
              <strong>06.30 - 16.30</strong>
              <small>Setiap hari</small>
            </article>
            <article className="feature-card">
              <div className="feature-icon"><MapPin /></div>
              <span>Lokasi</span>
              <strong>Magelang</strong>
              <small>Jawa Tengah</small>
            </article>
          </div>
        </section>

        <section className="highlight-section" id="galeri">
          <div className="container highlight-grid">
            <div className="highlight-image">
              <img
                src="https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1200&q=85"
                alt="Pemandangan Candi Borobudur"
              />
              <div className="highlight-image-label">
                <Sparkles size={17} />
                <span><small>Rasakan langsung</small><strong>Keajaiban Borobudur</strong></span>
              </div>
            </div>

            <div className="highlight-content">
              <span className="eyebrow">Yang Bisa Dikunjungi</span>
              <h2>Pengalaman terbaik di Borobudur</h2>
              <ul>
                {destinations.map((item, index) => (
                  <li key={item}>
                    <span>0{index + 1}</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <div className="brand footer-brand">
            <MapPin size={22} />
            Jelajah Jateng
          </div>
          <p>Temukan keindahan Jawa Tengah.</p>
          <div className="footer-contact">
            <a
              href="https://wa.me/6281234567890?text=Halo%2C%20saya%20ingin%20bertanya%20tentang%20Candi%20Borobudur"
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={17} /> +62 812-3456-7890
            </a>
            <a href="https://www.instagram.com/candiku.id/" target="_blank" rel="noreferrer">
              <span className="instagram-icon">IG</span> @candiku.id
            </a>
          </div>
          <small>© 2026 Jelajah Jateng</small>
        </div>
      </footer>

    </>
  )
}

function App() {
  const [role, setRole] = useState(() => sessionStorage.getItem('jelajah-jateng-role'))

  function handleLogin(nextRole) {
    sessionStorage.setItem('jelajah-jateng-role', nextRole)
    setRole(nextRole)
  }

  function handleLogout() {
    sessionStorage.removeItem('jelajah-jateng-role')
    setRole(null)
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={role === 'admin'
            ? <Navigate to="/admin" replace />
            : role === 'user'
              ? <Navigate to="/" replace />
              : <Login onLogin={handleLogin} />}
        />
        <Route
          path="/admin"
          element={role === 'admin'
            ? <Admin onLogout={handleLogout} />
            : role === 'user'
              ? <Navigate to="/" replace />
              : <Navigate to="/login" replace />}
        />
        <Route
          path="/"
          element={role === 'user'
            ? <HomePage onLogout={handleLogout} />
            : role === 'admin'
              ? <Navigate to="/admin" replace />
              : <Navigate to="/login" replace />}
        />
        <Route
          path="*"
          element={<Navigate to={role === 'admin' ? '/admin' : role === 'user' ? '/' : '/login'} replace />}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
