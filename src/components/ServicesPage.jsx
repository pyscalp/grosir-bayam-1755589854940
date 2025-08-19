// src/pages/servicespage.jsx
import React from 'react'
import FeatureCard from '../components/featurecard'
import { motion } from 'framer-motion'
import { Truck, Package, Users } from 'lucide-react'

function ServicesPage() {
  const services = [
    {
      icon: Truck,
      title: 'Pasokan Grosir Skala Besar',
      description: 'Kami menyediakan bayam segar dalam jumlah besar untuk memenuhi kebutuhan restoran, katering, supermarket, dan distributor Anda.',
    },
    {
      icon: Package,
      title: 'Bayam Segar Pilihan',
      description: 'Setiap helai bayam dipilih dengan cermat, memastikan hanya produk terbaik dan tersegar yang sampai ke tangan Anda.',
    },
    {
      icon: Users,
      title: 'Kemitraan Jangka Panjang',
      description: 'Kami membangun hubungan yang kuat dengan pelanggan, menawarkan solusi pasokan yang disesuaikan dengan kebutuhan bisnis Anda.',
    },
  ]

  return (
    <div className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <motion.h1
          className="text-4xl md:text-5xl font-bold text-primary text-center mb-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Layanan Kami
        </motion.h1>

        <motion.p
          className="text-lg text-gray-700 text-center max-w-3xl mx-auto mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Grosir Bayam berkomitmen untuk menyediakan layanan terbaik dalam pasokan bayam segar. Kami memahami pentingnya kualitas dan keandalan bagi bisnis Anda.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <FeatureCard
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>

        <section className="mt-16 text-center">
          <motion.h2
            className="text-3xl font-bold text-secondary mb-6"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Proses Pengiriman Kami
          </motion.h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <motion.div
              className="bg-white p-6 rounded-lg shadow-md text-center md:w-1/3"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <img src="/images/spinach-delivery.svg" alt="Pengiriman" className="w-32 h-32 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-primary mb-2">Logistik Efisien</h3>
              <p className="text-gray-600">Pengiriman terencana untuk menjaga kesegaran produk.</p>
            </motion.div>
            <motion.div
              className="bg-white p-6 rounded-lg shadow-md text-center md:w-1/3"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <img src="/images/spinach-quality.svg" alt="Kontrol Kualitas" className="w-32 h-32 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-primary mb-2">Kontrol Kualitas</h3>
              <p className="text-gray-600">Pengecekan ketat sebelum pengiriman.</p>
            </motion.div>
            <motion.div
              className="bg-white p-6 rounded-lg shadow-md text-center md:w-1/3"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <img src="/images/spinach-support.svg" alt="Dukungan Pelanggan" className="w-32 h-32 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-primary mb-2">Dukungan Pelanggan</h3>
              <p className="text-gray-600">Tim kami siap membantu Anda.</p>
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default ServicesPage