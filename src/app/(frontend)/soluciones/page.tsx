import React from 'react'
import SolucionesClient from './SolucionesClient'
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
            
            <SolucionesClient />
            
            <div className="relative z-10 pt-16">
                <DemoCTA />
            </div>
        </main>
    )
}
