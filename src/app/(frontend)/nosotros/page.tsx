import React from 'react'
import WorldMapClientOnly from '@/components/nosotros/WorldMapClientOnly'
import ClientLogos from '@/components/nosotros/ClientLogos'
import AnimatedTeamSection from '@/components/nosotros/AnimatedTeamSection'
import Timeline from '@/components/nosotros/Timeline'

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

            {/* Socios y Certificaciones */}
            <section className="px-6 pt-0 pb-16 mx-auto max-w-7xl -mt-40">
                {/* Header – mismo patrón que el resto de la página */}
                <p className="uppercase font-extrabold font-nunito text-xl tracking-[0.5em] bg-linear-to-r from-[#0ACE9E] to-[#079ACD] bg-clip-text text-transparent mb-4">
                    Socios y Certificaciones
                </p>
                <h2 className="text-5xl md:text-6xl font-extrabold text-slate-800 dark:text-zinc-100 mb-4 font-nunito">
                    Certificaciones
                </h2>
                <p className="text-xl md:text-2xl text-slate-600 dark:text-zinc-400 font-nunito leading-relaxed mb-12 max-w-3xl">
                    Respaldados por los estándares más exigentes de la industria tecnológica y
                    financiera.
                </p>

                {/* Body: two columns */}
                <div className="flex flex-col md:flex-row gap-12 items-start">
                    {/* Left – Finnovista + descripción */}
                    <div className="flex-1 flex flex-col gap-8">
                        <div className="flex items-start gap-6">
                            <img
                                src="/img/nosotros/socios/finnovista.png"
                                alt="Finnovista Fintech Radar México VIII Edición"
                                className="w-44 shrink-0 rounded-xl object-contain"
                            />
                            <div className="text-justify font-nunito text-slate-600 dark:text-zinc-400 text-lg leading-relaxed space-y-4">
                                <p>
                                    DigyBot ha sido reconocido e incluido en la octava edición del{' '}
                                    <strong className="text-slate-800 dark:text-zinc-100">
                                        Finnovista Fintech Radar México
                                    </strong>
                                    .
                                </p>
                                <p>
                                    En Digyto somos innovadores y disruptivos en todos nuestros
                                    procesos, nuestra infraestructura tecnológica está{' '}
                                    <span className="underline decoration-[#0ACE9E] underline-offset-2">
                                        basada al 100% en la nube
                                    </span>{' '}
                                    para nuestras soluciones SAAS, por ello seleccionamos a la mejor
                                    nube de cómputo: AWS.
                                </p>
                                <p>
                                    Esto nos ha permitido heredar los controles de seguridad y
                                    conformidad más integrales,{' '}
                                    <span className="underline decoration-[#079ACD] underline-offset-2">
                                        tales como SOC 1 y 2, PCI etc.
                                    </span>{' '}
                                    Por lo tanto podemos cumplir con los requisitos de conformidad
                                    del sector financiero entre otros.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right – certification logos */}
                    <div className="flex flex-col gap-5 shrink-0 w-full md:w-60">
                        {[
                            { src: '/img/nosotros/socios/aicpa-soc.png', alt: 'AICPA SOC' },
                            {
                                src: '/img/nosotros/socios/pci.png',
                                alt: 'PCI Security Standards Council',
                            },
                            {
                                src: '/img/nosotros/socios/iso27001.png',
                                alt: 'ISO 27001 Certified',
                            },
                            {
                                src: '/img/nosotros/socios/csa.png',
                                alt: 'CSA Cloud Security Alliance',
                            },
                        ].map(({ src, alt }) => (
                            <div
                                key={alt}
                                className="flex items-center justify-center h-20 px-6 rounded-2xl border border-slate-100 dark:border-zinc-700 shadow-sm hover:shadow-md transition-shadow duration-300"
                            >
                                <img
                                    src={src}
                                    alt={alt}
                                    className="max-h-14 max-w-full object-contain"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Nuestra Trayectoria */}
            <section className="text-center px-6 pt-24 pb-24 mx-auto max-w-4xl">
                <p className="uppercase font-extrabold font-nunito text-xl tracking-[0.5em] bg-linear-to-r from-[#0ACE9E] to-[#079ACD] bg-clip-text text-transparent mb-4">
                    Nuestra Trayectoria
                </p>
                <h2 className="text-5xl md:text-6xl font-extrabold text-slate-800 dark:text-zinc-100 mb-6 font-nunito">
                    Un camino impulsado por la inovación
                </h2>
                <p className="text-xl md:text-2xl text-slate-600 dark:text-zinc-400 font-nunito leading-relaxed">
                    Cada línea de código y cada estrategia implementada cuentan nuestra historia.
                    Nos avala la experiencia de transformar ideas complejas en soluciones
                    tecnológicas reales, escalables y con propósito.
                </p>
            </section>
            <Timeline />
        </>
    )
}
