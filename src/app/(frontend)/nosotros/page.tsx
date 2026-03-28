import React from 'react'
import WorldMap from '@/components/WorldMap'
import ClientLogos from '@/components/ClientLogos'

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
            <section className="py-20 border-b border-zinc-800 text-center px-6 mt-20 mx-20">
                <div className="w-full mx-auto">
                    <p className="uppercase font-extrabold font-nunito text-xl tracking-[0.5em] bg-linear-to-r from-[#0ACE9E] to-[#079ACD] bg-clip-text text-transparent">
                        Nosotros
                    </p>
                    <h1 className="text-5xl md:text-6xl font-extrabold text-slate-800 dark:text-zinc-100 mb-4 font-nunito">
                        Nuestro ADN
                    </h1>
                    <div className="flex justify-between">
                        <div className="w-4/12 my-auto">
                            <p className="text-3xl text-slate-900 dark:text-zinc-400 max-w-3xl mx-auto text-center font-nunito mt-8 mb-12">
                                Somos <b>"geeks"</b> amantes de la tecnología desde hace más de{' '}
                                <b className="underline">10 años</b>, nuestra misión es revolucionar
                                la forma en que las empresas interactúan con sus clientes, manejan
                                sus finanzas y aprovechan la transformación digital ayudándoles
                                mediante tecnologías disruptivas e innovadoras.
                            </p>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src="/img/nosotros/image.png"
                                alt="10+ Años de experiencia"
                                className="w-48 h-48 mx-auto object-contain drop-shadow-2xl"
                            />
                        </div>
                        <div className="w-7/12">
                            <WorldMap />
                        </div>
                    </div>
                    <div className="mt-16">
                        <p className="text-center text-sm uppercase tracking-widest text-zinc-500 font-nunito mb-8 underline">
                            Empresas que confían en nosotros
                        </p>
                        <ClientLogos />
                    </div>
                </div>
            </section>

            {/* Misión y visión */}
            <section className="max-w-5xl mx-auto px-6 py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div>
                        <h2 className="text-2xl md:text-3xl font-bold text-zinc-100 mb-3 font-jakarta">
                            Nuestra misión
                        </h2>
                        <p className="text-zinc-400 leading-relaxed">
                            Diseñamos, desarrollamos e integramos soluciones tecnológicas
                            financieras y de atención al cliente. Con más de una década de
                            experiencia internacional, somos el aliado estratégico que necesitas
                            para aprovechar la transformación digital y revolucionar la forma en que
                            interactúas con tu mercado
                        </p>
                    </div>
                    <div>
                        <h2 className="text-2xl md:text-3xl font-bold text-zinc-100 mb-3">
                            Nuestra visión
                        </h2>
                        <p className="text-zinc-400 leading-relaxed">
                            Ser el socio tecnológico de referencia en Latinoamérica, reconocido por
                            entregar soluciones de alto impacto y relaciones de largo plazo con
                            nuestros clientes.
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
