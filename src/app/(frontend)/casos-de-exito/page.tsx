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
      {/* Page hero */}
      <section className="py-20 border-b border-zinc-800 text-center px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-zinc-100 mb-4">Casos de Éxito</h1>
          <p className="text-lg text-zinc-400 max-w-xl mx-auto">
            Resultados reales de empresas que confiaron en Digyto para transformar sus operaciones.
          </p>
        </div>
      </section>

      {/* Grid de casos */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {casos.map((c) => (
            <article
              key={c.cliente}
              className="bg-zinc-900 border border-zinc-800 rounded-xl p-7 flex flex-col gap-2"
            >
              <span className="inline-block px-3 py-1 bg-violet-900/30 text-violet-400 rounded-full text-xs font-semibold w-fit">
                {c.tag}
              </span>
              <h3 className="text-zinc-100 text-xl font-bold mt-2">{c.cliente}</h3>
              <p className="text-zinc-500 text-sm m-0">{c.industria}</p>
              <div className="mt-4 flex flex-col gap-4">
                <div>
                  <span className="block text-xs uppercase tracking-widest text-zinc-500 mb-1">
                    Reto
                  </span>
                  <p className="text-zinc-400 text-sm m-0">{c.reto}</p>
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-widest text-zinc-500 mb-1">
                    Resultado
                  </span>
                  <p className="text-violet-400 font-semibold text-sm m-0">{c.resultado}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
