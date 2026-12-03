import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Clock, MapPin, Check, X, Calendar } from 'lucide-react'
import Button from '../components/Button'
import { packages } from '../data/packages'
import NotFound from './NotFound'

export default function PackageDetail(){
 const {id}=useParams(); const item=packages.find(p=>p.id===id); const [modal,setModal]=useState(false)
 if(!item)return <NotFound/>
 return <><section className="package-detail-hero"><div className="container"><Link to="/paket" className="back-link"><ArrowLeft size={18}/>Kembali ke paket</Link><div className="package-detail-grid"><div><span className="eyebrow">{item.duration}</span><h1>{item.name}</h1><p><MapPin size={17}/>{item.location}</p></div><img src={item.image} alt={item.name}/></div></div></section><section className="section"><div className="container detail-layout"><article className="detail-content"><h2>Tentang paket ini</h2><p className="lead">{item.description}</p><h3>Itinerary perjalanan</h3><div className="timeline">{item.itinerary.map((day,i)=><div key={day.day}><span>{i+1}</span><div><small>{day.day}</small><h4>{day.title}</h4><p>{day.detail}</p></div></div>)}</div><div className="included-grid"><div><h3>Sudah termasuk</h3>{item.included.map(f=><p key={f}><Check size={16}/>{f}</p>)}</div><div><h3>Belum termasuk</h3>{item.excluded.map(f=><p key={f}><X size={16}/>{f}</p>)}</div></div></article><aside className="detail-sidebar"><div className="info-card booking-card"><small>Harga per orang</small><strong>Rp{item.price.toLocaleString('id-ID')}</strong><div><Clock/><span><small>Durasi</small><b>{item.duration}</b></span></div><div><MapPin/><span><small>Titik keberangkatan</small><b>{item.departure}</b></span></div><Button icon={false} onClick={()=>setModal(true)}>Pilih Paket</Button></div></aside></div></section>{modal&&<div className="modal-backdrop" onClick={()=>setModal(false)}><div className="modal" role="dialog" aria-modal="true" onClick={e=>e.stopPropagation()}><div className="modal-icon"><Calendar/></div><h2>Paket berhasil dipilih</h2><p><b>{item.name}</b> telah masuk ke simulasi pemesanan. Belum ada pembayaran atau pemesanan sungguhan.</p><Button icon={false} onClick={()=>setModal(false)}>Mengerti</Button></div></div>}</>
}
