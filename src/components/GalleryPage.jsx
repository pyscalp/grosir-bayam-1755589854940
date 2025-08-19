// src/pages/gallerypage.jsx
import React from 'react'
import ProductCard from '../components/productcard'
import { motion } from 'framer-motion'

function GalleryPage() {
  const products = [
    {
      image: '/images/spinach-bulk.svg',
      title: 'Bayam Curah Segar',
      description: 'Bayam segar pilihan, tersedia dalam kemasan curah besar untuk kebutuhan industri dan katering.',
    },
    {
      image: '/images/spinach-fresh.svg',
      title: 'Bayam Kemasan Premium',
      description: 'Bayam yang sudah dicuci bersih dan dikemas rapi, siap untuk distribusi ke supermarket dan toko ritel.',
    },
    {
      image: '/images/spinach-packed.svg',
      title: 'Bayam Organik Bersertifikat',
      description: 'Bayam organik yang ditanam tanpa pestisida, cocok untuk pasar kesehatan dan restoran organik.',
    },
    {
      image: '/images/spinach-harvest.svg',
      title: 'Bayam Panen Pagi',
      description: 'Bayam yang dipanen di pagi hari untuk menjaga kesegaran maksimal, langsung dari kebun.',
    },
    {
      image: '/images/spinach-bundle.svg',
      title: 'Bayam Ikatan Tradisional',
      description: 'Bayam diikat secara tradisional, cocok untuk pasar tradisional dan pelanggan yang mencari tampilan otentik.',
    },
    {
      image: '/images/spinach-delivery-box.svg',
      title: 'Bayam Siap Kirim',
      description: 'Bayam yang sudah disortir dan dikemas dalam kotak pengiriman khusus untuk menjaga kualitas selama transit.',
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
          Galeri Produk Kami
        </motion.h1>

        <motion.p
          className="text-lg text-gray-700 text-center max-w-3xl mx-auto mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Lihat berbagai jenis dan kemasan bayam segar yang kami sediakan. Setiap produk kami adalah bukti komitmen kami terhadap kualitas dan kesegaran.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <ProductCard
              key={index}
              image={product.image}
              title={product.title}
              description={product.description}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default GalleryPage