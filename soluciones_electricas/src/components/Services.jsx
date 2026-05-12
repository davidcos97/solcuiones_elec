import React from 'react'
import { motion } from 'framer-motion'
import { Settings, Zap, Plug, Search, TrendingUp, ClipboardCheck } from 'lucide-react'

const ServiceCard = ({ icon: Icon, title, description, tags }) => {
  const handleMouseMove = (e) => {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = (y - centerY) / 10
    const rotateY = (centerX - x) / 10
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`
    card.style.setProperty('--x', `${(x / rect.width) * 100}%`)
    card.style.setProperty('--y', `${(y / rect.height) * 100}%`)
  }

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)`
  }

  return (
    <div 
      className="service-card" 
      onMouseMove={handleMouseMove} 
      onMouseLeave={handleMouseLeave}
    >
      <div className="service-icon"><Icon size={28} /></div>
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="service-tags">
        {tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
      </div>
    </div>
  )
}

const Services = () => {
  const services = [
    {
      icon: Settings,
      title: "Mantenimiento Eléctrico",
      description: "Preventivo y correctivo para instalaciones eléctricas residenciales, comerciales e industriales.",
      tags: ["Preventivo", "Correctivo"]
    },
    {
      icon: Zap,
      title: "Atención de Emergencias",
      description: "Respuesta rápida 24/7 para fallas e imprevistos eléctricos. Estamos cuando más nos necesitas.",
      tags: ["24/7", "Urgente"]
    },
    {
      icon: Plug,
      title: "Instalaciones Eléctricas",
      description: "Diseño e instalación de sistemas eléctricos residenciales, comerciales e industriales.",
      tags: ["Baja tensión", "Media tensión"]
    },
    {
      icon: Search,
      title: "Diagnóstico y Reparación",
      description: "Identificamos y solucionamos fallas eléctricas de manera efectiva con equipos especializados.",
      tags: ["Termografía", "MEGGER"]
    },
    {
      icon: TrendingUp,
      title: "Mejoras y Adecuaciones",
      description: "Modernizamos y optimizamos tus instalaciones eléctricas para mayor eficiencia energética.",
      tags: ["Eficiencia", "Modernización"]
    },
    {
      icon: ClipboardCheck,
      title: "Informes RETIE / RETILAP",
      description: "Elaboración de informes técnicos normativos para cumplimiento legal y certificaciones.",
      tags: ["RETIE", "RETILAP"]
    }
  ]

  return (
    <section className="services" id="servicios">
      <div className="container">
        <div className="section-header">
          <h2 className="reveal">Nuestros Servicios</h2>
          <p className="reveal">Excelencia técnica respaldada por años de experiencia y una respuesta ágil.</p>
        </div>
        <div className="services-grid">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <ServiceCard {...s} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
