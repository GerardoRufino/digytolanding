'use client'

import React, { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import WorldMapClientOnly from '@/components/nosotros/WorldMapClientOnly'
import ClientLogos from '@/components/nosotros/ClientLogos'
import AnimatedTeamSection from '@/components/nosotros/AnimatedTeamSection'
import Timeline from '@/components/nosotros/Timeline'

gsap.registerPlugin(ScrollTrigger)

// NOTA: Se ha eliminado `export const metadata` temporalmente porque Next.js no permite exportar metadata en 'use client'.

export default function NosotrosPage() {
    useLayoutEffect(() => {
        const sections = gsap.utils.toArray('.gsap-animated-section') as HTMLElement[]

        sections.forEach((sec) => {
            gsap.fromTo(
                sec,
                { opacity: 0, y: 120 }, // Empieza mucho más abajo para que el recorrido sea largo
                {
                    opacity: 1,
                    y: 0,
                    duration: 1.5, // Duración más lenta (1.5 segundos)
                    ease: 'power3.out', // Un "frenado" suave al llegar a la posición
                    scrollTrigger: {
                        trigger: sec,
                        start: 'top 65%', // Hace que la animación empiece SOLO cuando el inicio de la sección llegue casi a la mitad de la pantalla (65%)
                        toggleActions: 'play none none reverse',
                    },
                },
            )
        })

        return () => {
            ScrollTrigger.killAll()
        }
    }, [])

    return (
        <>
            {/* ── Hero ── */}
            <section className="gsap-animated-section px-6 md:px-12 lg:px-20 pt-0 pb-16 max-w-7xl mx-auto -mt-6">
                <div className="text-center mb-12">
                    <p className="uppercase font-extrabold font-nunito text-sm tracking-[0.45em] bg-linear-to-r from-[#0ACE9E] to-[#079ACD] bg-clip-text text-transparent mb-4">
                        Nosotros
                    </p>
                    <h1 className="font-nunito font-black text-4xl sm:text-5xl md:text-6xl text-[#0D1B3E] dark:text-zinc-100 mb-6 leading-tight">
                        Nuestro{' '}
                        <span
                            className="bg-clip-text text-transparent"
                            style={{
                                backgroundImage:
                                    'linear-gradient(135deg, #0ACE3C 10%, #079ACD 100%)',
                            }}
                        >
                            ADN
                        </span>
                    </h1>
                    <div
                        className="h-1 w-20 mb-6 rounded-full mx-auto"
                        style={{ background: 'linear-gradient(to right, #0ACE3C, #079ACD)' }}
                    />
                </div>

                {/* Texto + mapa */}
                <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center">
                    <div className="w-full lg:w-5/12 flex flex-col items-center lg:items-start text-center lg:text-left mt-16 lg:mt-24">
                        <p className="text-lg sm:text-xl text-slate-600 dark:text-zinc-400 font-nunito leading-relaxed max-w-xl mb-8">
                            Somos <b>"geeks"</b> amantes de la tecnología desde hace más de{' '}
                            <b className="underline decoration-[#0ACE9E] underline-offset-2">
                                10 años
                            </b>
                            . Nuestra misión es revolucionar la forma en que las empresas
                            interactúan con sus clientes, manejan sus finanzas y aprovechan la
                            transformación digital mediante tecnologías disruptivas e innovadoras.
                        </p>
                        <img
                            src="/img/nosotros/image.png"
                            alt="10+ Años de experiencia"
                            className="w-36 h-36 sm:w-44 sm:h-44 object-contain drop-shadow-2xl self-center"
                        />
                    </div>
                    <div className="w-full lg:w-7/12 relative -mt-12">
                        {/* Mancha de degradado detrás del mapa */}
                        <div
                            className="absolute inset-0 -z-10 scale-110"
                            style={{
                                background:
                                    'radial-gradient(ellipse 80% 70% at 50% 50%, rgba(10,206,158,0.22) 0%, rgba(7,154,205,0.18) 45%, transparent 75%)',
                                filter: 'blur(32px)',
                            }}
                        />
                        <WorldMapClientOnly />
                    </div>
                </div>
            </section>

            {/* ── Clientes ── */}
            <section className="gsap-animated-section px-6 md:px-12 lg:px-20 py-16 max-w-7xl mx-auto">
                <p className="text-center text-sm uppercase tracking-widest font-nunito font-bold text-zinc-400 dark:text-zinc-500 mb-8">
                    Empresas que confían en nosotros
                </p>
                <ClientLogos />
            </section>

            {/* ── Equipo ── */}
            <div className="gsap-animated-section">
                <AnimatedTeamSection />
            </div>

            {/* ── Socios y Certificaciones ── */}
            <section className="gsap-animated-section px-6 md:px-12 lg:px-20 py-24 max-w-7xl mx-auto">
                {/* Encabezado de sección */}
                <div className="mb-16 text-center">
                    <p className="uppercase font-extrabold font-nunito text-sm tracking-[0.45em] bg-linear-to-r from-[#0ACE9E] to-[#079ACD] bg-clip-text text-transparent mb-4">
                        Socios y Certificaciones
                    </p>
                    <h2 className="font-nunito font-black text-3xl sm:text-4xl md:text-5xl text-[#0D1B3E] dark:text-zinc-100 leading-tight mb-4">
                        Infraestructura segura,
                        <br />
                        <span
                            className="bg-clip-text text-transparent"
                            style={{
                                backgroundImage:
                                    'linear-gradient(135deg, #0ACE3C 10%, #079ACD 100%)',
                            }}
                        >
                            respaldada globalmente
                        </span>
                    </h2>
                    <div
                        className="h-1 w-20 rounded-full mb-6 mx-auto"
                        style={{ background: 'linear-gradient(to right, #0ACE3C, #079ACD)' }}
                    />
                    <p className="text-lg md:text-xl text-slate-600 dark:text-zinc-400 font-nunito leading-relaxed max-w-3xl mx-auto">
                        En Digyto construimos sobre bases sólidas. Nuestra tecnología cumple con los
                        estándares internacionales más exigentes del sector financiero y
                        tecnológico, garantizando la seguridad y confianza de cada operación.
                    </p>
                </div>

                {/* Socios clave */}
                <div className="mb-20">
                    <p className="uppercase font-extrabold font-nunito text-xl tracking-[0.45em] bg-linear-to-r from-[#0ACE9E] to-[#079ACD] bg-clip-text text-transparent mb-10 text-center">
                        Socios clave
                    </p>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        {/* Texto */}
                        <div className="space-y-5 font-nunito text-slate-600 dark:text-zinc-400 text-lg leading-relaxed">
                            <p>
                                En Digyto siempre buscamos la mejor experiencia para nuestros
                                clientes, por ello hemos creado{' '}
                                <strong className="text-[#0D1B3E] dark:text-zinc-100">
                                    acuerdos y alianzas con proveedores líderes en el sector
                                    tecnológico
                                </strong>
                                .
                            </p>
                            <p>
                                La colaboración con proveedores TI especializados nos ayuda a
                                diseñar, desarrollar e implementar{' '}
                                <strong className="text-[#0D1B3E] dark:text-zinc-100">
                                    soluciones robustas y seguras hechas en casa
                                </strong>
                                . Además nos permiten tener agilidad y confianza para enfocarnos con
                                buen paso en nuestros clientes y sus portfolios.
                            </p>
                        </div>
                        {/* Grid de logos */}
                        <div className="grid grid-cols-3 gap-x-10 gap-y-8 items-center">
                            {[
                                { src: '/img/nosotros/socios/aws.png', alt: 'AWS' },
                                { src: '/img/nosotros/socios/microsoft.png', alt: 'Microsoft' },
                                { src: '/img/nosotros/socios/huawei.png', alt: 'Huawei Cloud' },
                                { src: '/img/nosotros/socios/fortinet.png', alt: 'Fortinet' },
                                { src: '/img/nosotros/socios/tablau.png', alt: 'Tableau' },
                                { src: '/img/nosotros/socios/google.png', alt: 'Google' },
                                {
                                    src: '/img/nosotros/socios/united.png',
                                    alt: 'United World Telecom',
                                },
                                {
                                    src: '/img/nosotros/socios/tollfree.png',
                                    alt: 'Tollfree Forwarding',
                                },
                            ].map(({ src, alt }) => (
                                <div key={alt} className="flex items-center justify-center">
                                    <img
                                        src={src}
                                        alt={alt}
                                        className={`object-contain transition-all duration-300 ${
                                            alt === 'Tableau'
                                                ? 'h-20'
                                                : alt === 'Google'
                                                  ? 'h-14'
                                                  : 'h-10'
                                        }`}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Reconocimiento Finnovista */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
                    <div className="order-2 lg:order-1 space-y-5 font-nunito text-slate-600 dark:text-zinc-400 text-lg leading-relaxed">
                        <p className="font-black text-2xl text-[#0D1B3E] dark:text-zinc-100">
                            Finnovista Fintech Radar
                            <br />
                            México — VIII Edición
                        </p>
                        <p>
                            <strong className="text-[#0D1B3E] dark:text-zinc-100">Digyto</strong>, a
                            través de su plataforma{' '}
                            <span className="underline decoration-[#0ACE9E] underline-offset-2">
                                DigyBot
                            </span>
                            , ha sido reconocido e incluido en la octava edición del{' '}
                            <strong className="text-[#0D1B3E] dark:text-zinc-100">
                                Finnovista Fintech Radar México
                            </strong>
                            , uno de los estudios de referencia del ecosistema fintech en
                            Latinoamérica. Este reconocimiento valida la propuesta de valor de
                            Digyto dentro del segmento de soluciones de automatización
                            conversacional para instituciones financieras.
                        </p>
                    </div>
                    <div className="order-1 lg:order-2 flex justify-center">
                        <div className="relative">
                            {/* Glow detrás de la imagen */}
                            <div
                                className="absolute inset-0 rounded-3xl blur-2xl opacity-40 scale-95"
                                style={{
                                    background:
                                        'radial-gradient(ellipse at center, #0ACE9E 0%, #079ACD 60%, transparent 100%)',
                                }}
                            />
                            <img
                                src="/img/nosotros/revista.png"
                                alt="Finnovista Fintech Radar México VIII Edición"
                                className="relative w-full max-w-xl md:max-w-2xl object-contain"
                            />
                        </div>
                    </div>
                </div>

                {/* Infraestructura cloud */}
                <div className="max-w-3xl mx-auto mb-16 space-y-4 font-nunito text-slate-600 dark:text-zinc-400 text-lg leading-relaxed text-center">
                    <p>
                        En Digyto somos innovadores y disruptivos en todos nuestros procesos.
                        Nuestra infraestructura tecnológica está basada al{' '}
                        <strong className="text-[#0D1B3E] dark:text-zinc-100">
                            100% en la nube
                        </strong>{' '}
                        para nuestras soluciones SaaS, por ello seleccionamos a la mejor plataforma
                        de cómputo:{' '}
                        <strong className="text-[#0D1B3E] dark:text-zinc-100">AWS</strong>.
                    </p>
                    <p>
                        Esto nos ha permitido heredar los controles de seguridad y conformidad más
                        integrales,{' '}
                        <span className="underline decoration-[#079ACD] underline-offset-2">
                            tales como SOC 1 y 2, PCI DSS, ISO 27001 y CSA
                        </span>
                        , cumpliendo con los requisitos del sector financiero, gubernamental y
                        empresarial a nivel global.
                    </p>
                </div>

                {/* Certificaciones */}
                <p className="uppercase font-extrabold font-nunito text-sm tracking-[0.45em] text-slate-400 dark:text-zinc-500 mb-8 text-center">
                    Certificaciones que nos avalan
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[
                        {
                            src: '/img/nosotros/soc.png',
                            alt: 'AICPA SOC',
                            title: 'SOC 1 & SOC 2',
                            desc: 'Controles de seguridad auditados por terceros sobre sistemas de información.',
                        },
                        {
                            src: '/img/nosotros/pci.png',
                            alt: 'PCI DSS',
                            title: 'PCI DSS',
                            desc: 'Estándar de seguridad para el procesamiento de datos de tarjetas de pago.',
                        },
                        {
                            src: '/img/nosotros/iso.png',
                            alt: 'ISO 27001',
                            title: 'ISO 27001',
                            desc: 'Norma internacional de gestión de seguridad de la información.',
                        },
                        {
                            src: '/img/nosotros/csa.png',
                            alt: 'CSA',
                            title: 'Cloud Security Alliance',
                            desc: 'Mejores prácticas para entornos de computación en la nube seguros.',
                        },
                    ].map(({ src, alt, title, desc }) => (
                        <div
                            key={alt}
                            className="flex flex-col items-center text-center gap-4 p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                        >
                            <img src={src} alt={alt} className="h-24 object-contain" />
                            <p className="font-nunito font-black text-base text-[#0D1B3E] dark:text-zinc-100">
                                {title}
                            </p>
                            <p className="font-nunito text-sm text-[#0D1B3E] dark:text-zinc-200 leading-relaxed">
                                {desc}
                            </p>
                        </div>
                    ))}
                </div>
            </section>
        </>
    )
}
