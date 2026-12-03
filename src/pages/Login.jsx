import { useEffect, useState } from 'react'
import { Eye, EyeOff, LockKeyhole, MapPin, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import './Login.css'

const DEMO_ACCOUNTS = [
  { role: 'user', label: 'Pengunjung', email: 'demo@gmail.com', password: 'jelajah123' },
  { role: 'admin', label: 'Admin', email: 'admin@gmail.com', password: 'admin123' },
]

export default function Login({ onLogin }) {
  const [showPassword, setShowPassword] = useState(false)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    const previousTitle = document.title
    document.title = 'Masuk | Jelajah Jateng'
    return () => { document.title = previousTitle }
  }, [])

  function handleSubmit(event) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const email = String(formData.get('email')).trim().toLowerCase()
    const password = formData.get('password')
    const account = DEMO_ACCOUNTS.find(
      (item) => item.email === email && item.password === password,
    )

    if (!account) {
      setNotice('Email atau kata sandi belum benar. Pilih salah satu akun demo di atas.')
      return
    }

    onLogin(account.role)
  }

  return (
    <main className="login-page">
      <section className="login-panel">
        <Link className="login-brand" to="/" aria-label="Jelajah Jateng, kembali ke beranda">
          <span className="login-brand-icon"><MapPin size={21} /></span>
          <span>Jelajah <strong>Jateng</strong></span>
        </Link>

        <div className="login-card">
          <span className="eyebrow">Selamat datang kembali</span>
          <h1>Masuk ke akunmu</h1>
          <p className="login-description">
            Masuk untuk melanjutkan rencana perjalananmu menjelajahi Jawa Tengah.
          </p>

          <div className="login-demo-accounts">
            {DEMO_ACCOUNTS.map((account) => (
              <div className="login-demo-account" key={account.role}>
                <strong>Login {account.label}</strong>
                <span>Email: <code>{account.email}</code></span>
                <span>Kata sandi: <code>{account.password}</code></span>
              </div>
            ))}
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            <label htmlFor="login-email">Alamat email</label>
            <div className="login-input-wrap">
              <UserRound size={18} aria-hidden="true" />
              <input
                autoComplete="email"
                id="login-email"
                name="email"
                placeholder="nama@email.com"
                required
                type="email"
              />
            </div>

            <label htmlFor="login-password">Kata sandi</label>
            <div className="login-input-wrap">
              <LockKeyhole size={18} aria-hidden="true" />
              <input
                autoComplete="current-password"
                id="login-password"
                name="password"
                placeholder="Masukkan kata sandi"
                required
                type={showPassword ? 'text' : 'password'}
              />
              <button
                aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                type="button"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <div className="login-options">
              <label className="remember-option">
                <input name="remember" type="checkbox" />
                <span>Ingat saya</span>
              </label>
              <span className="login-help">Butuh bantuan?</span>
            </div>

            <button className="login-submit" type="submit">Masuk</button>
            {notice && <p className="login-notice" role="status">{notice}</p>}
          </form>

          <p className="login-back">
            Akun demo belum diverifikasi melalui server.
          </p>
        </div>

        <p className="login-copyright">© 2026 Jelajah Jateng</p>
      </section>

      <aside className="login-visual" aria-label="Keindahan Candi Borobudur">
        <div className="login-visual-content">
          <span>Mulai dari sini</span>
          <h2>Perjalanan hebat dimulai dengan satu langkah.</h2>
          <p>Temukan tempat, budaya, dan cerita yang membuat Jawa Tengah begitu istimewa.</p>
        </div>
      </aside>
    </main>
  )
}
