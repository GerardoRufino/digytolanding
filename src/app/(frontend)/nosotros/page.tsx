import React from 'react'

export const metadata = {
  title: 'Nosotros — Digyto',
  description: 'Conoce al equipo detrás de Digyto y nuestra misión.',
}

export default function NosotrosPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Nosotros</h1>
          <p className="page-subtitle">
            Somos un equipo apasionado por la tecnología y comprometido con el crecimiento de
            nuestros clientes.
          </p>
        </div>
      </section>

      <section className="container section">
        <div className="two-col">
          <div>
            <h2>Nuestra misión</h2>
            <p>
              En Digyto creemos que la transformación digital no es un lujo, sino una necesidad para
              mantenerse competitivo. Nuestra misión es hacer esa transición accesible, ágil y
              sostenible para empresas de cualquier tamaño.
            </p>
          </div>
          <div>
            <h2>Nuestra visión</h2>
            <p>
              Ser el socio tecnológico de referencia en Latinoamérica, reconocido por entregar
              soluciones de alto impacto y relaciones de largo plazo con nuestros clientes.
            </p>
          </div>
        </div>
      </section>

      <section className="values-section">
        <div className="container">
          <h2 className="section-title">Nuestros valores</h2>
          <div className="values-grid">
            {[
              { icon: '🤝', title: 'Confianza', desc: 'Construimos relaciones transparentes y honestas.' },
              { icon: '💡', title: 'Innovación', desc: 'Exploramos nuevas tecnologías para resolver viejos problemas.' },
              { icon: '🎯', title: 'Resultados', desc: 'Nos enfocamos en el impacto real, no solo en el proceso.' },
              { icon: '🌱', title: 'Crecimiento', desc: 'Aprendemos y mejoramos continuamente.' },
            ].map((v) => (
              <div key={v.title} className="value-card">
                <span className="value-icon">{v.icon}</span>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
