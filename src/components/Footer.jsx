import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="brand light"><span className="brand-mark"><MapPin size={21} /></span><span>Jelajah <b>Jateng</b></span></Link>
          <p>Temukan destinasi, budaya, dan pengalaman perjalanan terbaik di seluruh Jawa Tengah.</p>
        </div>
        <div><h4>Jelajahi</h4><Link to="/destinasi">Destinasi</Link><Link to="/paket">Paket Wisata</Link><Link to="/tentang">Tentang Kami</Link></div>
        <div><h4>Bantuan</h4><a href="mailto:halo@jelajahjateng.id">Email Kami</a><a href="tel:+62245550124">+62 24 5550124</a><span>Senin–Sabtu, 08.00–17.00</span></div>
        <div><h4>Ikuti Kami</h4><div className="socials"><a href="https://instagram.com" aria-label="Instagram">IG</a><a href="https://facebook.com" aria-label="Facebook">FB</a><a href="https://youtube.com" aria-label="YouTube">YT</a></div></div>
      </div>
      <div className="container copyright"><span>© 2026 Jelajah Jateng. Semua hak dilindungi.</span><span>Kota wisata · Budaya · Alam</span></div>
    </footer>
  )
}
