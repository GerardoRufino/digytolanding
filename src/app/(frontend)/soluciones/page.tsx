import React from 'react'
import DemoCTA from '@/components/home/DemoCTA'
import AmbientBackground from '@/components/home/AmbientBackground'

export const metadata = {
    title: 'Soluciones — Digyto',
    description: 'Tecnología a medida para cada etapa de tu transformación digital. Descubre todas nuestras soluciones empresariales.',
}

export default function SolucionesPage() {
    return (
        <main className="relative bg-transparent min-h-screen">
            <AmbientBackground />
            
            <section className="py-32 border-b border-zinc-800 text-center px-6 min-h-[50vh] flex flex-col items-center justify-center">
                <h1 className="text-5xl md:text-6xl font-bold text-zinc-100 mb-4 font-nunito tracking-tight">Soluciones</h1>
                <p className="text-lg text-zinc-400 max-w-xl mx-auto font-medium">
                    Próximamente nuestras arquitecturas...
                </p>
            </section>
            
            <div className="relative z-10">
                <DemoCTA />
            </div>
        </main>
    )
}
