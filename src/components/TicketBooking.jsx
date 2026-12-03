import { useEffect, useState } from 'react'
import { ArrowLeft, CalendarDays, Check, MapPin, Ticket, Users } from 'lucide-react'
import { saveOrder } from '../data/orders'

const ticketPrice = 50000

function getToday() {
  const date = new Date()
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export default function TicketBooking({ onBack }) {
  const [ticketCount, setTicketCount] = useState('1')
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState('')

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  function handleSubmit(event) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const count = Number(formData.get('ticketCount'))

    try {
      saveOrder({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name: String(formData.get('name')).trim(),
        email: String(formData.get('email')).trim(),
        visitDate: String(formData.get('date')),
        ticketCount: count,
        totalPrice: ticketPrice * count,
        createdAt: new Date().toISOString(),
      })
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Pesanan tidak dapat disimpan.')
      return
    }

    setSubmitted(true)
  }

  return (
    <main className="booking-page">
      <header className="booking-header">
        <div className="container booking-header-inner">
          <a className="brand" href="#" onClick={(event) => { event.preventDefault(); onBack() }}>
            <MapPin size={22} />
            Jelajah Jateng
          </a>
          <button className="booking-back" onClick={onBack}>
            <ArrowLeft size={17} /> Kembali ke destinasi
          </button>
        </div>
      </header>

      <div className="container booking-layout">
        <section className="booking-form-section">
          <span className="eyebrow">Pemesanan Tiket</span>
          <h1>{submitted ? 'Pemesanan dicatat!' : 'Pesan tiket Borobudur'}</h1>
          {submitted ? (
            <div className="booking-success">
              <span className="success-icon"><Check size={26} /></span>
              <h2>Terima kasih!</h2>
              <p>Permintaan tiketmu berhasil dicatat sebagai simulasi. Tidak ada pembayaran sungguhan.</p>
              <button className="primary-button" onClick={onBack}>Kembali ke Beranda</button>
            </div>
          ) : (
            <>
              <p className="booking-intro">Isi data kunjunganmu. Pemesanan ini hanya simulasi untuk tugas sekolah.</p>
              <form className="booking-form" onSubmit={handleSubmit}>
                <label>
                  Nama pemesan
                  <input name="name" type="text" placeholder="Masukkan nama lengkap" required />
                </label>
                <label>
                  Email pemesan
                  <input name="email" type="email" placeholder="nama@email.com" required />
                </label>
                <label>
                  Tanggal kunjungan
                  <span className="input-with-icon"><CalendarDays size={18} /><input name="date" type="date" min={getToday()} required /></span>
                </label>
                <label>
                  Jumlah tiket
                  <span className="input-with-icon"><Users size={18} /><input name="ticketCount" type="number" min="1" step="1" value={ticketCount} onChange={(event) => setTicketCount(event.target.value)} required /></span>
                </label>
                <button className="primary-button booking-submit" type="submit">Konfirmasi Pesanan <Ticket size={17} /></button>
                {submitError && <p className="booking-error" role="alert">{submitError}</p>}
              </form>
            </>
          )}
        </section>

        <aside className="booking-summary">
          <img src="/candi.jpg" alt="Candi Borobudur" />
          <div className="summary-content">
            <span className="eyebrow">Destinasi pilihan</span>
            <h2>Candi Borobudur</h2>
            <p><MapPin size={16} /> Magelang, Jawa Tengah</p>
            <div className="summary-price"><span>Harga tiket</span><strong>Rp{ticketPrice.toLocaleString('id-ID')} <small>/ orang</small></strong></div>
            <div className="summary-price total-price"><span>Total</span><strong>Rp{(ticketPrice * Number(ticketCount || 0)).toLocaleString('id-ID')}</strong></div>
          </div>
        </aside>
      </div>
    </main>
  )
}
