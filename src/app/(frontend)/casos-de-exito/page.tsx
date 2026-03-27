import React from 'react'

export const metadata = {
  title: 'Casos de Éxito — Digyto',
  description: 'Descubre cómo hemos ayudado a empresas a transformarse digitalmente.',
}

const casos = [
  {
    cliente: 'Retail Corp',
    industria: 'Retail',
    reto: 'Digitalizar su catálogo de +10,000 productos y unificar canales de venta.',
    resultado: 'Incremento del 40% en ventas online en los primeros 6 meses.',
    tag: 'E-commerce',
  },
  {
    cliente: 'FinStart',
    industria: 'Fintech',
    reto: 'Lanzar una plataforma de pagos segura con cumplimiento regulatorio.',
    resultado: 'Lanzamiento en 3 meses con 0 incidentes de seguridad.',
    tag: 'Fintech',
  },
  {
    cliente: 'MedGroup',
    industria: 'Salud',
    reto: 'Automatizar la gestión de citas y expedientes médicos.',
    resultado: 'Reducción del 60% en tiempos administrativos.',
    tag: 'HealthTech',
  },
  {
    cliente: 'LogiPro',
    industria: 'Logística',
    reto: 'Visibilidad en tiempo real de toda su cadena de suministro.',
    resultado: 'Reducción de 25% en costos operativos en el primer año.',
    tag: 'Logística',
  },
]

export default function CasosPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Casos de Éxito</h1>
          <p className="page-subtitle">
            Resultados reales de empresas que confiaron en Digyto para transformar sus operaciones.
          </p>
        </div>
      </section>

      <section className="container section">
        <div className="casos-grid">
          {casos.map((c) => (
            <article key={c.cliente} className="caso-card">
              <span className="caso-tag">{c.tag}</span>
              <h3>{c.cliente}</h3>
              <p className="caso-industria">{c.industria}</p>
              <div className="caso-body">
                <div>
                  <strong>Reto</strong>
                  <p>{c.reto}</p>
                </div>
                <div>
                  <strong>Resultado</strong>
                  <p className="caso-resultado">{c.resultado}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
