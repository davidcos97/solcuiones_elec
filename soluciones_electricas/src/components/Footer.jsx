import React from 'react'
import { Instagram, Facebook, Phone, Mail, MapPin } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-info">
            <div className="nav-logo">LÓPEZ<span>SOLUCIONES</span></div>
            <p>Ingeniería eléctrica de confianza. Soluciones integrales para hogares y empresas.</p>
            <div className="social-links">
              <a href="#"><Instagram size={20} /></a>
              <a href="#"><Facebook size={20} /></a>
            </div>
          </div>
          
          <div className="footer-links">
            <h4>Navegación</h4>
            <ul>
              <li><a href="#inicio">Inicio</a></li>
              <li><a href="#servicios">Servicios</a></li>
              <li><a href="#cotizar">Cotización</a></li>
            </ul>
          </div>
          
          <div className="footer-contact">
            <h4>Contacto</h4>
            <ul>
              <li><Phone size={16} /> +57 321 635 1521</li>
              <li><Mail size={16} /> info@lopezsoluciones.com</li>
              <li><MapPin size={16} /> Pereira, Risaralda</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} López Soluciones Eléctricas. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
