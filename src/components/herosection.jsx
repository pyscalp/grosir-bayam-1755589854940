// src/components/herosection.jsx
import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

function HeroSection() {
  return (
    <section className="bg-gradient-to-r from-primary to-secondary text-white py-20 md:py-32 relative overflow-hidden">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-4">
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center md:text-left md:w-1/2 mb-10 md:mb-0"
        >
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4">
            Bayam Segar, Kualitas Terbaik, Harga Grosir!
          </h1>
          <p className="text-lg md:text-xl mb-8">
            Penyedia bayam segar langsung dari petani, siap memenuhi kebutuhan bisnis Anda dalam skala besar.
          </p>
          <Link
            to="/contact"
            className="bg-accent hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105"
          >
            Pesan Sekarang
          </Link>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="md:w-1/2 flex justify-center"
        >
          <img
            src="/images/spinach-hero.svg"
            alt="Bayam Segar"
            className="w-full max-w-md h-auto"
          />
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection