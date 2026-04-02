import TimelineCasosExito from '@/components/casos-de-exito/TimelineCasosExito'
import BusinessModelSection from '@/components/casos-de-exito/BusinessModelSection'
import AmbientBackground from '@/components/home/AmbientBackground'

export const metadata = {
    title: 'Casos de Éxito — Digyto',
    description: 'Descubre cómo hemos ayudado a empresas a transformarse digitalmente.',
}

export default function CasosPage() {
    return (
        <main className="relative bg-transparent min-h-screen">
            <AmbientBackground />
            <TimelineCasosExito />
            {/* <BusinessModelSection /> */}
        </main>
    )
}
