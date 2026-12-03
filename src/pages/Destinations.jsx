import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal } from 'lucide-react'
import DestinationCard from '../components/DestinationCard'
import { destinations } from '../data/destinations'

export default function Destinations() {
  const [params] = useSearchParams()
  const [query,setQuery] = useState(params.get('q') || '')
  const [category,setCategory] = useState('Semua')
  const [sort,setSort] = useState('recommended')
  const cats = ['Semua','Alam','Budaya','Sejarah','Pantai','Keluarga','Pegunungan']
  const filtered = useMemo(() => {
    let data = destinations.filter(d => (category === 'Semua' || d.category === category) && `${d.name} ${d.location} ${d.category}`.toLowerCase().includes(query.toLowerCase()))
    if(sort === 'low') data=[...data].sort((a,b)=>a.price-b.price)
    if(sort === 'high') data=[...data].sort((a,b)=>b.price-a.price)
    if(sort === 'name') data=[...data].sort((a,b)=>a.name.localeCompare(b.name))
    return data
  },[query,category,sort])
  return <div className="page-shell">
    <section className="page-hero"><div className="container"><span className="eyebrow">Katalog Destinasi</span><h1>Temukan tempat<br/>yang ingin kamu kunjungi.</h1></div></section>
    <section className="section"><div className="container">
      <div className="catalog-tools"><div className="search-field"><Search size={19}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Cari nama atau lokasi"/></div><label className="sort-field"><SlidersHorizontal size={17}/><select value={sort} onChange={e=>setSort(e.target.value)}><option value="recommended">Urutan rekomendasi</option><option value="low">Harga terendah</option><option value="high">Harga tertinggi</option><option value="name">Nama A–Z</option></select></label></div>
      <div className="filter-row">{cats.map(c=><button key={c} className={category===c?'active':''} onClick={()=>setCategory(c)}>{c}</button>)}</div>
      <p className="result-count">Menampilkan {filtered.length} destinasi</p>
      {filtered.length ? <div className="destinations-grid">{filtered.map(item => <DestinationCard key={item.id} item={item}/>)}</div> : <div className="empty-state"><Search size={34}/><h3>Destinasi tidak ditemukan</h3><p>Coba kata kunci atau kategori yang berbeda.</p><button className="button button-secondary" onClick={()=>{setQuery('');setCategory('Semua')}}>Hapus filter</button></div>}
    </div></section>
  </div>
}
