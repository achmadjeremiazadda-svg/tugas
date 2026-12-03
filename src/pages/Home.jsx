import { useNavigate } from 'react-router-dom'
import { Search, Mountain, Landmark, Church, Waves, Users, Trees } from 'lucide-react'
import { motion } from 'framer-motion'
import Button from '../components/Button'
import DestinationCard from '../components/DestinationCard'
import PackageCard from '../components/PackageCard'
import { destinations } from '../data/destinations'
import { packages } from '../data/packages'

const categories = [
  {name:'Wisata Alam', icon:Trees}, {name:'Wisata Budaya', icon:Church}, {name:'Wisata Sejarah', icon:Landmark},
  {name:'Wisata Pantai', icon:Waves}, {name:'Wisata Keluarga', icon:Users}, {name:'Wisata Pegunungan', icon:Mountain}
]

export default function Home() {
  const navigate = useNavigate()
  const submit = e => { e.preventDefault(); navigate(`/destinasi?q=${encodeURIComponent(e.currentTarget.elements.search.value)}`) }
  return <>
    <section className="hero-section">
      <div className="container hero-grid">
        <motion.div className="hero-copy" initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.6}}>
          <span className="eyebrow">Eksplorasi Jawa Tengah</span>
          <h1>Temukan Keindahan<br/><span>Jawa Tengah.</span></h1>
          <p>Berjalanlah melewati budaya, alam, dan kisah yang membentuk setiap sudut Jawa Tengah.</p>
          <form className="hero-search" onSubmit={submit}><Search size={20}/><input name="search" placeholder="Cari destinasi wisata..." aria-label="Cari destinasi"/><button type="submit">Cari</button></form>
          <Button to="/destinasi">Jelajahi Destinasi</Button>
        </motion.div>
        <motion.div className="hero-visual" initial={{opacity:0,x:25}} animate={{opacity:1,x:0}} transition={{duration:.7}}>
          <img src="https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1600&q=88" alt="Candi Borobudur"/>
          <div className="hero-location"><span>Destinasi terpilih</span><strong>Candi Borobudur</strong><small>Magelang, Jawa Tengah</small></div>
        </motion.div>
      </div>
    </section>

    <section className="section category-section"><div className="container">
      <div className="section-heading compact"><div><span className="eyebrow">Temukan Sesuai Minat</span><h2>Jenis perjalanan</h2></div><p>Pilih pengalaman yang paling sesuai dengan ritme perjalananmu.</p></div>
      <div className="category-grid">{categories.map(({name,icon:Icon}) => <button key={name} onClick={() => navigate(`/destinasi?q=${encodeURIComponent(name.replace('Wisata ',''))}`)}><span><Icon size={24}/></span><strong>{name}</strong></button>)}</div>
    </div></section>

    <section className="section"><div className="container">
      <div className="section-heading"><div><span className="eyebrow">Pilihan Utama</span><h2>Destinasi unggulan</h2></div><Button to="/destinasi" variant="secondary">Lihat semua</Button></div>
      <div className="destinations-grid">{destinations.slice(0,4).map(item => <DestinationCard key={item.id} item={item}/>)}</div>
    </div></section>

    <section className="section soft-section"><div className="container">
      <div className="popular-layout">
        <div className="popular-copy"><span className="eyebrow">Paling Banyak Dikunjungi</span><h2>Tempat yang selalu<br/>ingin kembali dikunjungi</h2><p>Rangkaian destinasi paling diminati wisatawan, mulai dari panorama alam hingga warisan sejarah.</p><Button to="/destinasi" variant="secondary">Jelajahi Destinasi</Button></div>
        <div className="popular-grid"><DestinationCard item={destinations[4]} horizontal/><DestinationCard item={destinations[6]} horizontal/><DestinationCard item={destinations[8]} horizontal/></div>
      </div>
    </div></section>

    <section className="section"><div className="container">
      <div className="section-heading"><div><span className="eyebrow">Perjalanan Pilihan</span><h2>Paket wisata unggulan</h2></div><Button to="/paket" variant="secondary">Lihat semua paket</Button></div>
      <div className="packages-grid">{packages.slice(0,3).map(item => <PackageCard key={item.id} item={item}/>)}</div>
    </div></section>

    <section className="about-strip"><div className="container about-grid"><img src="https://images.unsplash.com/photo-1555400038-63f5ba517a47?auto=format&fit=crop&w=1200&q=85" alt="Wisata budaya Jawa Tengah"/><div><span className="eyebrow">Tentang Jelajah Jateng</span><h2>Lebih dekat dengan<br/>cerita Jawa Tengah.</h2><p>Jelajah Jateng membantu wisatawan menemukan tempat, memahami karakter daerah, dan merencanakan perjalanan secara lebih mudah.</p><Button to="/tentang" variant="secondary">Kenali Kami</Button></div></div></section>
    <section className="cta-section"><div className="container cta-inner"><div><span>Mulai perjalananmu</span><h2>Jawa Tengah menunggu untuk dijelajahi.</h2></div><Button to="/destinasi">Temukan Destinasi</Button></div></section>
  </>
}
