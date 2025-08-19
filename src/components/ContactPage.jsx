// src/pages/contactpage.jsx
import React from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'

function ContactPage() {
  return (
    <div className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <motion.h1
          className="text-4xl md:text-5xl font-bold text-primary text-center mb-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Hubungi Kami
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            className="bg-white p-8 rounded-lg shadow-lg"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h2 className="text-3xl font-semibold text-secondary mb-6">Informasi Kontak</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Mail size={32} className="text-accent flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold text-primary">Email</h3>
                  <p className="text-gray-700">info@grosirbayam.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone size={32} className="text-accent flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold text-primary">Telepon</h3>
                  <p className="text-gray-700">(021) 123-4567</p>
                  <p className="text-gray-700">(081) 234-5678</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin size={32} className="text-accent flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold text-primary">Alamat</h3>
                  <p className="text-gray-700">Jl. Segar Hijau No. 123</p>
                  <p className="text-gray-700">Kota Sayur, 12345</p>
                  <p className="text-gray-700">Indonesia</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock size={32} className="text-accent flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold text-primary">Jam Operasional</h3>
                  <p className="text-gray-700">Senin - Jumat: 08:00 - 17:00 WIB</p>
                  <p className="text-gray-700">Sabtu: 08:00 - 12:00 WIB</p>
                  <p className="text-gray-700">Minggu: Tutup</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="bg-white p-8 rounded-lg shadow-lg"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <h2 className="text-3xl font-semibold text-secondary mb-6">Kirim Pesan kepada Kami</h2>
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-gray-700 text-lg font-medium mb-2">Nama Lengkap</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Masukkan nama Anda"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-700 text-lg font-medium mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Masukkan email Anda"
                  required
                />
              </div>
              <div>
                <label htmlFor="subject" className="block text-gray-700 text-lg font-medium mb-2">Subjek</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Subjek pesan Anda"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-gray-700 text-lg font-medium mb-2">Pesan</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Tulis pesan Anda di sini..."
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-primary hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg text-lg transition-all duration-300 transform hover:scale-105"
              >
                Kirim Pesan
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default ContactPage