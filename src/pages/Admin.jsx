import { useEffect, useState } from 'react'
import { Bell, CalendarDays, LogOut, MapPin, Ticket, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getOrders, ORDERS_STORAGE_KEY, ORDERS_UPDATED_EVENT } from '../data/orders'
import './Admin.css'

function formatPrice(amount) {
  return `Rp${Number(amount).toLocaleString('id-ID')}`
}

function formatDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default function Admin({ onLogout }) {
  const [orders, setOrders] = useState([])
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    document.title = 'Admin | Jelajah Jateng'

    function refreshOrders() {
      try {
        setOrders(getOrders())
        setLoadError('')
      } catch (error) {
        setLoadError(error instanceof Error ? error.message : 'Data pesanan tidak dapat dibaca.')
      }
    }

    function handleStorageChange(event) {
      if (event.key === ORDERS_STORAGE_KEY) refreshOrders()
    }

    refreshOrders()
    window.addEventListener('storage', handleStorageChange)
    window.addEventListener(ORDERS_UPDATED_EVENT, refreshOrders)

    return () => {
      document.title = 'Candi Borobudur | Jelajah Jateng'
      window.removeEventListener('storage', handleStorageChange)
      window.removeEventListener(ORDERS_UPDATED_EVENT, refreshOrders)
    }
  }, [])

  const totalTickets = orders.reduce((total, order) => total + Number(order.ticketCount || 0), 0)
  const totalIncome = orders.reduce((total, order) => total + Number(order.totalPrice || 0), 0)

  return (
    <div className="admin-page">
      <header className="admin-header">
        <div className="container admin-header-inner">
          <Link className="brand" to="/admin">
            <MapPin size={22} />
            Jelajah Jateng <span className="admin-badge">Admin</span>
          </Link>
          <button className="admin-logout" onClick={onLogout} type="button">
            <LogOut size={17} /> Keluar
          </button>
        </div>
      </header>

      <main className="container admin-content">
        <div className="admin-heading">
          <div>
            <span className="eyebrow">Ringkasan Pengelolaan</span>
            <h1>Halaman Admin</h1>
            <p>Pantau pesanan tiket yang masuk dari pengunjung.</p>
          </div>
          <span className="admin-status"><span /> Admin aktif</span>
        </div>

        {loadError && <p className="admin-error" role="alert">{loadError}</p>}

        <section className="admin-stats" aria-label="Ringkasan pesanan">
          <article className="admin-stat-card">
            <span className="admin-stat-icon"><Bell size={20} /></span>
            <span>Total pesanan</span>
            <strong>{orders.length}</strong>
          </article>
          <article className="admin-stat-card">
            <span className="admin-stat-icon"><Ticket size={20} /></span>
            <span>Tiket dipesan</span>
            <strong>{totalTickets}</strong>
          </article>
          <article className="admin-stat-card">
            <span className="admin-stat-icon"><Users size={20} /></span>
            <span>Total nilai pesanan</span>
            <strong>{formatPrice(totalIncome)}</strong>
          </article>
        </section>

        <section className="admin-orders">
          <div className="admin-orders-heading">
            <div>
              <h2>Pesanan masuk</h2>
              <p>Daftar pesanan tiket yang tercatat di browser ini.</p>
            </div>
            {orders.length > 0 && (
              <span className="admin-notification" role="status" aria-live="polite">
                <Bell size={16} /> {orders.length} pesanan masuk
              </span>
            )}
          </div>

          {orders.length === 0 ? (
            <div className="admin-empty">
              <span><Ticket size={24} /></span>
              <h3>Belum ada pesanan</h3>
              <p>Pesanan baru akan muncul di sini setelah pengunjung mengonfirmasi tiket.</p>
            </div>
          ) : (
            <div className="admin-order-list">
              {orders.map((order) => (
                <article className="admin-order-card" key={order.id}>
                  <div className="admin-order-main">
                    <div className="admin-order-customer">
                      <strong>{order.name}</strong>
                      <span>{order.email}</span>
                    </div>
                    <span className="admin-order-pending">Menunggu konfirmasi</span>
                  </div>
                  <div className="admin-order-details">
                    <span><CalendarDays size={16} /> Kunjungan {formatDate(order.visitDate)}</span>
                    <span><Ticket size={16} /> {order.ticketCount} tiket</span>
                    <strong>{formatPrice(order.totalPrice)}</strong>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <p className="admin-demo-note">
          Data pesanan disimpan di browser ini untuk demo dan belum dikirim ke server.
        </p>
      </main>
    </div>
  )
}
