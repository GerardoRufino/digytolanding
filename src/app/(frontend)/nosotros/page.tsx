import React from 'react'
import WorldMapClientOnly from '@/components/nosotros/WorldMapClientOnly'
import ClientLogos from '@/components/nosotros/ClientLogos'
import AnimatedTeamSection from '@/components/nosotros/AnimatedTeamSection'

export const metadata = {
    title: 'Nosotros — Digyto',
    description: 'Conoce al equipo detrás de Digyto y nuestra misión.',
}

export default function NosotrosPage() {
    return (
        <>
            {/* Page hero */}
            <section className="text-center px-6 mt-40 mx-20">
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
                            <img
                                src="/img/nosotros/image.png"
                                alt="10+ Años de experiencia"
                                className="w-48 h-48 mx-auto object-contain drop-shadow-2xl"
                            />
                        </div>
                        <div className="w-7/12">
                            <WorldMapClientOnly />
                        </div>
                    </div>
                    <div className="mt-16 mb-40">
                        <p className="text-center text-sm uppercase tracking-widest text-zinc-500 font-nunito mb-8 underline underline-offset-8 decoration-teal-400">
                            Empresas que confían en nosotros
                        </p>
                        <ClientLogos />
                    </div>
                </div>
            </section>
            <AnimatedTeamSection />
        </>
    )
}
