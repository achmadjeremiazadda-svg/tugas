import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import PackageCard from '../components/PackageCard'
import { packages } from '../data/packages'

export default function Packages(){
  const [q,setQ]=useState(''); const [sort,setSort]=useState('recommended')
  const filtered=useMemo(()=>{let data=packages.filter(p=>`${p.name} ${p.location}`.toLowerCase().includes(q.toLowerCase())); if(sort==='low') data=[...data].sort((a,b)=>a.price-b.price); if(sort==='high') data=[...data].sort((a,b)=>b.price-a.price); return data},[q,sort])
  return <div className="page-shell"><section className="page-hero package-hero"><div className="container"><span className="eyebrow">Paket Perjalanan</span><h1>Rencanakan perjalanan<br/>tanpa perlu bingung.</h1></div></section><section className="section"><div className="container"><div className="catalog-tools"><div className="search-field"><Search size={19}/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Cari paket atau destinasi"/></div><label className="sort-field"><SlidersHorizontal size={17}/><select value={sort} onChange={e=>setSort(e.target.value)}><option value="recommended">Urutan rekomendasi</option><option value="low">Harga terendah</option><option value="high">Harga tertinggi</option></select></label></div><p className="result-count">Menampilkan {filtered.length} paket wisata</p>{filtered.length?<div className="packages-grid">{filtered.map(p=><PackageCard key={p.id} item={p}/>)}</div>:<div className="empty-state"><Search size={34}/><h3>Paket tidak ditemukan</h3><p>Coba kata kunci lainnya.</p></div>}</div></section></div>
}
