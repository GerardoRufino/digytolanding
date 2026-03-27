import React from 'react'

export const metadata = {
  title: 'Nosotros — Digyto',
  description: 'Conoce al equipo detrás de Digyto y nuestra misión.',
}

const valores = [
  { icon: '🤝', title: 'Confianza', desc: 'Construimos relaciones transparentes y honestas.' },
  {
    icon: '💡',
    title: 'Innovación',
    desc: 'Exploramos nuevas tecnologías para resolver viejos problemas.',
  },
  {
    icon: '🎯',
    title: 'Resultados',
    desc: 'Nos enfocamos en el impacto real, no solo en el proceso.',
  },
  { icon: '🌱', title: 'Crecimiento', desc: 'Aprendemos y mejoramos continuamente.' },
]

export default function NosotrosPage() {
  return (
    <>
      {/* Page hero */}
      <section className="py-20 border-b border-zinc-800 text-center px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-zinc-100 mb-4">Nosotros</h1>
          <p className="text-lg text-zinc-400 max-w-xl mx-auto">
            Somos un equipo apasionado por la tecnología y comprometido con el crecimiento de
            nuestros clientes.
          </p>
        </div>
      </section>

      {/* Misión y visión */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-zinc-100 mb-3">Nuestra misión</h2>
            <p className="text-zinc-400 leading-relaxed">
              En Digyto creemos que la transformación digital no es un lujo, sino una necesidad para
              mantenerse competitivo. Nuestra misión es hacer esa transición accesible, ágil y
              sostenible para empresas de cualquier tamaño.
            </p>
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-zinc-100 mb-3">Nuestra visión</h2>
            <p className="text-zinc-400 leading-relaxed">
              Ser el socio tecnológico de referencia en Latinoamérica, reconocido por entregar
              soluciones de alto impacto y relaciones de largo plazo con nuestros clientes.
            </p>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="bg-zinc-900 border-t border-zinc-800 py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-center text-3xl md:text-4xl font-bold text-zinc-100 mb-12">
            Nuestros valores
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {valores.map((v) => (
              <div
                key={v.title}
                className="bg-zinc-950 border border-zinc-800 rounded-xl p-7 text-center"
              >
                <span className="text-3xl block mb-3">{v.icon}</span>
                <h3 className="text-zinc-100 font-bold text-lg mb-2">{v.title}</h3>
                <p className="text-zinc-400 text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
