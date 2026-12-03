import { MapPin, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from './Button'

export default function DestinationCard({ item, horizontal=false }) {
  return (
    <article className={`destination-card ${horizontal ? 'horizontal' : ''}`}>
      <Link to={`/destinasi/${item.id}`} className="card-image"><img src={item.image} alt={item.name} loading="lazy" /><span className="category-pill">{item.category}</span></Link>
      <div className="card-body">
        <div className="card-meta"><span><MapPin size={14} />{item.location}</span><span className="rating"><Star size={14} fill="currentColor" />{item.rating}</span></div>
        <h3><Link to={`/destinasi/${item.id}`}>{item.name}</Link></h3>
        <div className="card-bottom"><span>{item.price ? `Mulai Rp${item.price.toLocaleString('id-ID')}` : 'Gratis masuk'}</span><Button to={`/destinasi/${item.id}`} variant="text" icon>Detail</Button></div>
      </div>
    </article>
  )
}
