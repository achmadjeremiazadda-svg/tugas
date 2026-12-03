import { Clock, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from './Button'

export default function PackageCard({ item }) {
  return (
    <article className="package-card">
      <Link to={`/paket/${item.id}`} className="package-image"><img src={item.image} alt={item.name} loading="lazy" /><span className="duration"><Clock size={14} />{item.duration}</span></Link>
      <div className="card-body">
        <span className="package-location"><MapPin size={14} />{item.location}</span>
        <h3><Link to={`/paket/${item.id}`}>{item.name}</Link></h3>
        <p>{item.description}</p>
        <div className="card-bottom"><div><small>Mulai dari</small><strong>Rp{item.price.toLocaleString('id-ID')}<em>/orang</em></strong></div><Button to={`/paket/${item.id}`} variant="secondary">Detail</Button></div>
      </div>
    </article>
  )
}
