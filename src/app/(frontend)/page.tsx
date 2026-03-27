import Link from 'next/link'
import React from 'react'

export const metadata = {
  title: 'Digyto — Inicio',
  description: 'Soluciones digitales que transforman tu negocio.',
}

const highlights = [
  {
    icon: '🚀',
    title: 'Agilidad',
    desc: 'Metodologías ágiles para entregar resultados rápidos y de calidad.',
  },
  {
    icon: '🔒',
    title: 'Seguridad',
    desc: 'Arquitecturas robustas con las mejores prácticas de seguridad.',
  },
  {
    icon: '📈',
    title: 'Escalabilidad',
    desc: 'Soluciones que crecen junto a tu negocio sin fricciones.',
  },
]

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="py-28 md:py-36 text-center px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-zinc-100">
            Transformamos tu negocio <br />
            <span className="text-violet-400">con tecnología digital</span>
          </h1>
          <p className="text-lg md:text-xl text-zinc-400 max-w-xl mx-auto mb-10">
            En Digyto diseñamos e implementamos soluciones digitales a medida para impulsar el
            crecimiento de tu empresa.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/soluciones"
              className="inline-block px-8 py-3.5 rounded-lg text-base font-semibold bg-blue-600 text-white hover:opacity-85 transition-opacity"
            >
              Ver soluciones
            </Link>
            <Link
              href="/nosotros"
              className="inline-block px-8 py-3.5 rounded-lg text-base font-semibold border-2 border-zinc-700 text-zinc-100 hover:bg-zinc-800 transition-colors"
            >
              Conocernos
            </Link>
          </div>
        </div>
      </section>

      {/* Destacados */}
      <section className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6 pb-20">
        {highlights.map((h) => (
          <div
            key={h.title}
            className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 text-center"
          >
            <span className="text-4xl block mb-4">{h.icon}</span>
            <h3 className="text-zinc-100 font-bold text-xl mb-2">{h.title}</h3>
            <p className="text-zinc-400 text-base">{h.desc}</p>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="bg-zinc-900 border-t border-zinc-800 py-20 text-center">
        <div className="max-w-5xl mx-auto px-6 flex flex-col items-center gap-8">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-100">
            ¿Listo para dar el siguiente paso?
          </h2>
          <Link
            href="/contacto"
            className="inline-block px-8 py-3.5 rounded-lg text-base font-semibold bg-violet-600 text-white hover:opacity-85 transition-opacity"
          >
            Contáctanos
          </Link>
        </div>
      </section>
    </>
  )
}
