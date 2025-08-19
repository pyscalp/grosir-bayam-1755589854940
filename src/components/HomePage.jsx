// src/pages/homepage.jsx
import React from 'react'
import HeroSection from '../components/herosection'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

function HomePage() {
  return (
    <div className="bg-gray-50">
      <HeroSection />

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-primary mb-8"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Mengapa Memilih Grosir Bayam?
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="p-6 bg-gray-100 rounded-lg shadow-md"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Check size={48} className="text-accent mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-secondary mb-2">Kualitas Terjamin</h3>
              <p className="text-gray-700">Bayam pilihan, dipanen pada puncak kesegaran, bebas pestisida.</p>
            </motion.div>
            <motion.div
              className="p-6 bg-gray-100 rounded-lg shadow-md"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Check size={48} className="text-accent mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-secondary mb-2">Harga Kompetitif</h3>
              <p className="text-gray-700">Penawaran harga grosir terbaik untuk volume besar.</p>
            </motion.div>
            <motion.div
              className="p-6 bg-gray-100 rounded-lg shadow-md"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Check size={48} className="text-accent mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-secondary mb-2">Pengiriman Cepat</h3>
              <p className="text-gray-700">Logistik efisien memastikan bayam tiba segar di tempat Anda.</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 text-center">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-primary mb-8"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Siap Memenuhi Kebutuhan Bayam Anda?
          </motion.h2>
          <motion.p
            className="text-lg text-gray-700 mb-8 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Apakah Anda pemilik restoran, katering, supermarket, atau distributor? Kami adalah mitra terpercaya Anda untuk pasokan bayam segar yang konsisten dan berkualitas.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Link
              to="/contact"
              className="bg-primary hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105"
            >
              Hubungi Kami Sekarang
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default HomePage