import React, { useState } from 'react'
import { motion } from 'framer-motion'

const QuoteForm = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    tel: '',
    mensaje: '',
    fecha: new Date().toISOString().split('T')[0]
  })

  const [rows, setRows] = useState([
    { service: '', price: '' },
    { service: '', price: '' },
    { service: '', price: '' }
  ])

  const handleRowChange = (index, field, value) => {
    const newRows = [...rows]
    newRows[index][field] = value
    setRows(newRows)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Cotización enviada:', { ...formData, services: rows })
    alert('Cotización enviada con éxito (Simulación)')
  }

  return (
    <section className="cotizacion-section" id="cotizar">
      <div className="container">
        <motion.div 
          className="cotizacion-form-wrapper"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="form-header">
            <div className="form-logo-text">
              LÓPEZ<small>SOLUCIONES ELÉCTRICAS</small>
            </div>
            <div className="form-header-title">SOLICITUD DE COTIZACIÓN</div>
          </div>

          <form className="form-body" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Nombre Completo / Empresa</label>
                <input 
                  type="text" 
                  value={formData.nombre} 
                  onChange={(e) => setFormData({...formData, nombre: e.target.value})} 
                  required 
                />
              </div>
              <div className="form-group">
                <label>Fecha</label>
                <input 
                  type="date" 
                  value={formData.fecha} 
                  onChange={(e) => setFormData({...formData, fecha: e.target.value})} 
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Correo Electrónico</label>
                <input 
                  type="email" 
                  value={formData.email} 
                  onChange={(e) => setFormData({...formData, email: e.target.value})} 
                  required 
                />
              </div>
              <div className="form-group">
                <label>Teléfono / WhatsApp</label>
                <input 
                  type="tel" 
                  value={formData.tel} 
                  onChange={(e) => setFormData({...formData, tel: e.target.value})} 
                  required 
                />
              </div>
            </div>

            <div className="table-section">
              <div className="table-header">
                <span>Descripción del Servicio</span>
                <span>Valor Estimado</span>
              </div>
              <div className="table-rows">
                {rows.map((row, i) => (
                  <div className="table-row" key={i}>
                    <input 
                      type="text" 
                      placeholder="Ej: Mantenimiento tablero principal" 
                      value={row.service}
                      onChange={(e) => handleRowChange(i, 'service', e.target.value)}
                    />
                    <input 
                      type="text" 
                      placeholder="$ 0.00" 
                      value={row.price}
                      onChange={(e) => handleRowChange(i, 'price', e.target.value)}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="form-group" style={{ marginTop: '1.5rem' }}>
              <label>Descripción detallada del requerimiento</label>
              <textarea 
                rows="4" 
                value={formData.mensaje} 
                onChange={(e) => setFormData({...formData, mensaje: e.target.value})}
              ></textarea>
            </div>

            <div className="form-footer">
              <p>GRACIAS POR ELEGIRNOS</p>
              <small>Esta cotización es preliminar y sujeta a visita técnica presencial.</small>
              <span className="bolt-deco">⚡</span>
            </div>

            <button type="submit" className="submit-btn">ENVIAR SOLICITUD DE COTIZACIÓN</button>
          </form>
        </motion.div>
      </div>
    </section>
  )
}

export default QuoteForm
