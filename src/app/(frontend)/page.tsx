import React from 'react'
import HeroSection from '@/components/home/HeroSection'
import PartnersSection from '@/components/home/PartnersSection'
import SolucionesSection from '@/components/home/SolucionesSection'
import PilaresSection from '@/components/home/PilaresSection'
import ClientsCarousel from '@/components/home/ClientsCarousel'
import AmbientBackground from '@/components/home/AmbientBackground'

import OtrosServiciosSection from '@/components/home/OtrosServiciosSection'
import DemoCTA from '@/components/home/DemoCTA'

export const metadata = {
    title: 'Digyto — Soluciones Digitales',
    description:
        'Transformamos tu negocio con tecnología digital. Diseñamos e implementamos soluciones a medida para impulsar el crecimiento de tu empresa.',
}

export default function HomePage() {
    return (
        <main className="relative bg-transparent min-h-screen">
            <AmbientBackground />
            <div className="relative z-10">
                <HeroSection />
                <PartnersSection />
                <PilaresSection />
                <ClientsCarousel />
                <SolucionesSection />
                <DemoCTA />
                <OtrosServiciosSection />
            </div>
        </main>
    )
}
