// src/pages/aboutpage.jsx
import React from 'react'
import { motion } from 'framer-motion'
import { Users, Building, Globe } from 'lucide-react'

function AboutPage() {
  return (
    <div className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <motion.h1
          className="text-4xl md:text-5xl font-bold text-primary text-center mb-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Tentang Kami: Grosir Bayam
        </motion.h1>

        <section className="mb-16">
          <div className="flex flex-col md:flex-row items-center gap-10">
            <motion.div
              className="md:w-1/2"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <img
                src="/images/spinach-farm.svg"
                alt="Petani Bayam"
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </motion.div>
            <motion.div
              className="md:w-1/2 text-center md:text-left"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              <h2 className="text-3xl font-semibold text-secondary mb-4">Kisah Kami</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Grosir Bayam didirikan dengan satu misi sederhana: menyediakan bayam segar berkualitas tinggi langsung dari kebun ke dapur bisnis Anda. Berawal dari kepedulian terhadap kualitas produk pertanian lokal, kami membangun jaringan dengan petani-petani terbaik yang menerapkan praktik pertanian berkelanjutan.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Sejak awal, kami berkomitmen untuk menjadi jembatan antara petani dan konsumen, memastikan rantai pasok yang efisien, transparan, dan menguntungkan semua pihak. Kami percaya bahwa sayuran segar adalah fondasi dari hidangan lezat dan gaya hidup sehat.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-semibold text-secondary text-center mb-8">Visi & Misi</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              className="bg-white p-8 rounded-lg shadow-md"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <h3 className="text-2xl font-bold text-primary mb-4">Visi</h3>
              <p className="text-gray-700">
                Menjadi distributor bayam grosir terkemuka di Indonesia, dikenal karena kualitas produk, keandalan layanan, dan komitmen terhadap keberlanjutan.
              </p>
            </motion.div>
            <motion.div
              className="bg-white p-8 rounded-lg shadow-md"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <h3 className="text-2xl font-bold text-primary mb-4">Misi</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Menyediakan bayam segar berkualitas premium secara konsisten.</li>
                <li>Membangun kemitraan yang kuat dengan petani lokal dan pelanggan.</li>
                <li>Menerapkan praktik bisnis yang etis dan bertanggung jawab.</li>
                <li>Memberikan layanan pelanggan yang responsif dan personal.</li>
              </ul>
            </motion.div>
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-semibold text-secondary text-center mb-8">Nilai Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="bg-white p-6 rounded-lg shadow-md text-center"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
            >
              <Users size={64} className="text-accent mx-auto mb-4" />
              <h3 className="text-xl font-bold text-primary mb-2">Integritas</h3>
              <p className="text-gray-700">Beroperasi dengan kejujuran dan transparansi dalam setiap aspek bisnis.</p>
            </motion.div>
            <motion.div
              className="bg-white p-6 rounded-lg shadow-md text-center"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              <Building size={64} className="text-accent mx-auto mb-4" />
              <h3 className="text-xl font-bold text-primary mb-2">Kualitas</h3>
              <p className="text-gray-700">Komitmen tak tergoyahkan terhadap standar kualitas tertinggi.</p>
            </motion.div>
            <motion.div
              className="bg-white p-6 rounded-lg shadow-md text-center"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.4 }}
            >
              <Globe size={64} className="text-accent mx-auto mb-4" />
              <h3 className="text-xl font-bold text-primary mb-2">Keberlanjutan</h3>
              <p className="text-gray-700">Mendukung praktik pertanian yang ramah lingkungan dan bertanggung jawab sosial.</p>
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default AboutPage