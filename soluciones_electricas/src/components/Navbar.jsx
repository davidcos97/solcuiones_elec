import React, { useState, useEffect } from 'react'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={isScrolled ? 'scrolled' : ''}>
      <a href="#" className="nav-logo">
        LÓPEZ<span>SOLUCIONES</span>
      </a>

      <div className={`mobile-menu ${isMenuOpen ? 'active' : ''}`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
        <li><a href="#inicio" onClick={() => setIsMenuOpen(false)}>Inicio</a></li>
        <li><a href="#servicios" onClick={() => setIsMenuOpen(false)}>Servicios</a></li>
        <li><a href="#sectores" onClick={() => setIsMenuOpen(false)}>Sectores</a></li>
        <li><a href="#contacto" onClick={() => setIsMenuOpen(false)}>Contacto</a></li>
        <li><a href="#cotizar" className="nav-cta" onClick={() => setIsMenuOpen(false)}>Cotizar</a></li>
      </ul>
    </nav>
  )
}

export default Navbar
