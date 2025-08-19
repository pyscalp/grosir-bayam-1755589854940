// src/components/navbar.jsx
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X, Package } from 'lucide-react'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { name: 'beranda', path: '/' },
    { name: 'tentang kami', path: '/about' },
    { name: 'layanan', path: '/services' },
    { name: 'galeri', path: '/gallery' },
    { name: 'kontak', path: '/contact' },
  ]

  return (
    <nav className="bg-primary text-white p-4 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold flex items-center gap-2">
          <Package className="text-accent" size={32} />
          Grosir Bayam
        </Link>
        <div className="hidden md:flex space-x-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="nav-link text-lg hover:text-accent transition-colors duration-300"
            >
              {link.name}
            </Link>
          ))}
        </div>
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white focus:outline-none">
            {isOpen ? <X size={30} /> : <Menu size={30} />}
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-primary mt-2 pb-4">
          <div className="flex flex-col items-center space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="nav-link text-lg hover:text-accent transition-colors duration-300"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar