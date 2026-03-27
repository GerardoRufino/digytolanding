import Link from 'next/link'
import React from 'react'

export const metadata = {
  title: 'Soluciones — Digyto',
  description: 'Conoce todas las soluciones digitales que Digyto ofrece para tu empresa.',
}

const soluciones = [
  {
    icon: '🛒',
    title: 'E-commerce',
    desc: 'Plataformas de venta online escalables, rápidas y fáciles de gestionar.',
    bullets: ['Catálogo de productos', 'Pasarelas de pago', 'Panel de administración', 'Integraciones con ERP/WMS'],
  },
  {
    icon: '📊',
    title: 'Business Intelligence',
    desc: 'Convierte tus datos en decisiones con dashboards en tiempo real.',
    bullets: ['Integración de fuentes', 'Visualización interactiva', 'Alertas automáticas', 'Exportación de reportes'],
  },
  {
    icon: '🤖',
    title: 'Automatización',
    desc: 'Elimina tareas manuales y reduce errores con flujos de trabajo inteligentes.',
    bullets: ['RPA', 'Integraciones API', 'Flujos no-code/low-code', 'Notificaciones automáticas'],
  },
  {
    icon: '📱',
    title: 'Apps Móviles',
    desc: 'Aplicaciones nativas e híbridas para iOS y Android con UX de alto impacto.',
    bullets: ['iOS & Android', 'Diseño UX/UI', 'Offline-first', 'Push notifications'],
  },
  {
    icon: '☁️',
    title: 'Cloud & DevOps',
    desc: 'Infraestructura segura, escalable y de bajo costo operativo en la nube.',
    bullets: ['AWS / Azure / GCP', 'CI/CD pipelines', 'Monitoreo 24/7', 'Reducción de costos'],
  },
  {
    icon: '🔐',
    title: 'Ciberseguridad',
    desc: 'Protege tus activos digitales con las mejores prácticas del mercado.',
    bullets: ['Auditorías de seguridad', 'Pentesting', 'Políticas de acceso', 'Cumplimiento regulatorio'],
  },
]

export default function SolucionesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Soluciones</h1>
          <p className="page-subtitle">
            Tecnología a medida para cada etapa de tu transformación digital.
          </p>
        </div>
      </section>

      <section className="container section">
        <div className="soluciones-grid">
          {soluciones.map((s) => (
            <div key={s.title} className="solucion-card">
              <span className="solucion-icon">{s.icon}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <ul className="solucion-bullets">
                {s.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-inner">
          <h2>¿Cuál solución necesitas?</h2>
          <Link href="/contacto" className="btn btn-primary">
            Hablemos
          </Link>
        </div>
      </section>
    </>
  )
}
