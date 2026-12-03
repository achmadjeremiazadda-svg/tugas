import { MapPinOff } from 'lucide-react'
import Button from '../components/Button'
export default function NotFound(){return <section className="not-found"><div><MapPinOff size={48}/><span>404</span><h1>Halaman tidak ditemukan</h1><p>Alamat yang kamu buka tidak tersedia atau sudah berpindah.</p><Button to="/">Kembali ke Beranda</Button></div></section>}
