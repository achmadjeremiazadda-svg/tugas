import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Clock, MapPin, Ticket, Info } from 'lucide-react'
import Button from '../components/Button'
import DestinationCard from '../components/DestinationCard'
import { destinations } from '../data/destinations'
import NotFound from './NotFound'

export default function DestinationDetail(){
  const {id}=useParams(); const item=destinations.find(d=>d.id===id)
  if(!item) return <NotFound/>
  const related=destinations.filter(d=>d.id!==id).slice(0,3)
  return <div className="detail-page">
    <section className="detail-hero"><img src={item.image} alt={item.name}/><div className="detail-overlay"></div><div className="container detail-title"><Link to="/destinasi" className="back-link"><ArrowLeft size={18}/>Kembali ke destinasi</Link><span className="eyebrow light-text">{item.category}</span><h1>{item.name}</h1><p><MapPin size={17}/>{item.location}</p></div></section>
    <section className="section"><div className="container detail-layout">
      <article className="detail-content"><span className="eyebrow">Tentang destinasi</span><h2>Rasakan karakter dan cerita tempat ini</h2><p className="lead">{item.description}</p><h3>Daya tarik utama</h3><div className="highlight-grid">{item.highlights.map(h=><div key={h}><span>0{item.highlights.indexOf(h)+1}</span><strong>{h}</strong></div>)}</div><h3>Galeri</h3><div className="gallery-grid">{item.gallery.map((g,i)=><img key={g} src={g} alt={`${item.name} ${i+1}`}/>)}</div></article>
      <aside className="detail-sidebar"><div className="info-card"><h3>Informasi kunjungan</h3><div><Ticket/><span><small>Harga tiket</small><strong>{item.price ? `Rp${item.price.toLocaleString('id-ID')}` : 'Gratis'}</strong></span></div><div><Clock/><span><small>Jam operasional</small><strong>{item.hours}</strong></span></div><div><MapPin/><span><small>Lokasi</small><strong>{item.location}</strong></span></div><Button to="/paket">Lihat paket terkait</Button></div><div className="facility-card"><h3>Fasilitas</h3>{item.facilities.map(f=><span key={f}><Info size={14}/>{f}</span>)}</div></aside>
    </div></section>
    <section className="section soft-section"><div className="container"><div className="section-heading"><div><span className="eyebrow">Pilihan Lain</span><h2>Destinasi serupa</h2></div></div><div className="destinations-grid">{related.map(d=><DestinationCard key={d.id} item={d}/>)}</div></div></section>
  </div>
}
