// src/components/footer.jsx
import React from 'react'
import { Mail, Phone, MapPin } from 'lucide-react'

function Footer() {
  return (
    <footer className="bg-secondary text-white p-8 mt-8">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4">Grosir Bayam</h3>
          <p className="text-gray-200">
            Penyedia bayam segar berkualitas tinggi untuk kebutuhan bisnis Anda.
            Kemitraan yang kuat, produk terbaik.
          </p>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-4">Kontak Kami</h3>
          <ul className="space-y-2">
            <li className="flex items-center gap-2">
              <MapPin size={20} className="text-accent" />
              <span>Jl. Segar Hijau No. 123, Kota Sayur, Indonesia</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={20} className="text-accent" />
              <span>(021) 123-4567</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={20} className="text-accent" />
              <span>info@grosirbayam.com</span>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-4">Tautan Cepat</h3>
          <ul className="space-y-2">
            <li><Link to="/about" className="hover:text-accent transition-colors duration-300">Tentang Kami</Link></li>
            <li><Link to="/services" className="hover:text-accent transition-colors duration-300">Layanan</Link></li>
            <li><Link to="/gallery" className="hover:text-accent transition-colors duration-300">Galeri Produk</Link></li>
            <li><Link to="/contact" className="hover:text-accent transition-colors duration-300">Kontak</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-400">
        &copy; {new Date().getFullYear()} Grosir Bayam. Semua Hak Dilindungi.
      </div>
    </footer>
  )
}

export default Footer