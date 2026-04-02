import React from 'react'
import DemoCTA from '@/components/home/DemoCTA'
import AmbientBackground from '@/components/home/AmbientBackground'
import SolucionesInteractive from '@/components/soluciones/SolucionesInteractive'

export const metadata = {
    title: 'Soluciones — Digyto',
    description:
        'Tecnología a medida para cada etapa de tu transformación digital. Descubre todas nuestras soluciones empresariales.',
}

export default function SolucionesPage() {
    return (
        <main className="relative bg-transparent min-h-screen">
            <AmbientBackground />
            <section className="relative pt-32 pb-16 px-6 lg:px-16 flex flex-col items-center justify-center text-center">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] bg-[#0ACE3C] opacity-[0.07] blur-[120px] rounded-full pointer-events-none" />

                <div className="mb-2 lg:mb-4 w-full flex flex-col items-center justify-center text-center">
                    <p className="hero-title-line uppercase font-extrabold font-nunito text-base md:text-xl tracking-[0.5em] bg-gradient-to-r from-[#0ACE9E] to-[#079ACD] bg-clip-text text-transparent">
                        Nuestras Soluciones
                    </p>
                    <h1 className="hero-title-line text-4xl md:text-5xl lg:text-6xl font-extrabold font-nunito tracking-tight text-slate-800 dark:text-zinc-100 leading-tight mt-3 max-w-4xl">
                        Tecnología diseñada para escalar tu negocio
                    </h1>
                </div>
                <p className="hero-desc text-xl md:text-xl text-slate-600 dark:text-zinc-400 max-w-2xl leading-relaxed inline-block">
                    Explora nuestro ecosistema de productos y servicios creados para automatizar,
                    optimizar y multiplicar tus resultados
                </p>
            </section>
            <SolucionesInteractive />

            <div className="relative z-10">
            </div>
        </main>
    )
}
