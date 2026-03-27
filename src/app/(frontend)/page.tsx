import Link from 'next/link'
import React from 'react'

export const metadata = {
  title: 'Digyto — Inicio',
  description: 'Soluciones digitales que transforman tu negocio.',
}

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <h1 className="hero-title">
            Transformamos tu negocio <br />
            <span className="accent">con tecnología digital</span>
          </h1>
          <p className="hero-subtitle">
            En Digyto diseñamos e implementamos soluciones digitales a medida para impulsar el
            crecimiento de tu empresa.
          </p>
          <div className="hero-actions">
            <Link href="/soluciones" className="btn btn-primary">
              Ver soluciones
            </Link>
            <Link href="/nosotros" className="btn btn-outline">
              Conocernos
            </Link>
          </div>
        </div>
      </section>

      {/* Destacados */}
      <section className="highlights container">
        <div className="highlight-card">
          <span className="highlight-icon">🚀</span>
          <h3>Agilidad</h3>
          <p>Metodologías ágiles para entregar resultados rápidos y de calidad.</p>
        </div>
        <div className="highlight-card">
          <span className="highlight-icon">🔒</span>
          <h3>Seguridad</h3>
          <p>Arquitecturas robustas con las mejores prácticas de seguridad.</p>
        </div>
        <div className="highlight-card">
          <span className="highlight-icon">📈</span>
          <h3>Escalabilidad</h3>
          <p>Soluciones que crecen junto a tu negocio sin fricciones.</p>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container cta-inner">
          <h2>¿Listo para dar el siguiente paso?</h2>
          <Link href="/contacto" className="btn btn-primary">
            Contáctanos
          </Link>
        </div>
      </section>
    </>
  )
}
