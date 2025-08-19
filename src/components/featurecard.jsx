// src/components/featurecard.jsx
import React from 'react'
import { motion } from 'framer-motion'

function FeatureCard({ icon: Icon, title, description }) {
  return (
    <motion.div
      className="bg-white p-6 rounded-lg shadow-lg text-center transform hover:scale-105 transition-transform duration-300"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6 }}
    >
      <div className="text-accent mb-4">
        <Icon size={64} className="mx-auto" />
      </div>
      <h3 className="text-xl font-semibold text-primary mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </motion.div>
  )
}

export default FeatureCard