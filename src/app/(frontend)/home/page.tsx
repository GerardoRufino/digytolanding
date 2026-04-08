'use client'

import React, { useEffect, useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import WorldMapClientOnly from '@/components/nosotros/WorldMapClientOnly'
import MercadosSection from '@/components/home/MercadosSection'
import EcosistemasSection from '@/components/home/EcosistemasSection'

gsap.registerPlugin(ScrollTrigger)

const STATS = [
    { value: '19', label: 'Países' },
    { value: '24', label: 'Mercados activos' },
    { value: '600K+', label: 'Clientes gestionados' },
]

export default function HomePageContent() {
    const heroRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

            tl.from('.hero-label', { y: 20, opacity: 0, duration: 0.8, delay: 0.2 })
                .from('.hero-title-line', { y: 30, opacity: 0, duration: 0.8, stagger: 0.15 }, '-=0.4')
                .from('.hero-divider', { scaleX: 0, origin: 'left', duration: 0.8 }, '-=0.4')
                .from('.hero-desc', { y: 20, opacity: 0, duration: 0.8 }, '-=0.4')
                .from('.hero-btn', { y: 20, opacity: 0, duration: 0.8, stagger: 0.1 }, '-=0.4')
                .from('.hero-image', { opacity: 0, scale: 0.95, duration: 1.5, ease: 'power3.out' }, 0.1) // Animación más sutil y suave

            // Animar sección Global Presence
            gsap.from('.global-presence-content > *', {
                scrollTrigger: {
                    trigger: '.global-presence-section',
                    start: 'top 80%',
                },
                y: 30,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: 'power3.out',
            })

            // Animar tarjetas de Resultados
            gsap.from('.resultados-header > *', {
                scrollTrigger: {
                    trigger: '.resultados-section',
                    start: 'top 80%',
                },
                y: 20,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: 'power3.out',
            })

            gsap.from('.resultado-card', {
                scrollTrigger: {
                    trigger: '.resultados-section',
                    start: 'top 70%',
                },
                y: 40,
                opacity: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: 'power3.out',
            })

        }, heroRef)

        return () => ctx.revert()
    }, [])

    return (
        <main ref={heroRef} className="flex flex-col w-full overflow-x-clip">
            {/* Hero */}
            <section className="flex items-center px-4 sm:px-6 lg:px-10 pt-6 pb-0 lg:py-0 lg:h-[calc(100vh-10rem)]">
                <div className="w-full h-full mx-auto flex flex-col lg:flex-row items-center gap-0 lg:gap-16 xl:gap-24">
                    <div className="flex flex-col items-center text-center lg:items-start lg:text-left justify-center flex-1 lg:-mt-16 lg:ml-10 xl:ml-20">
                        <p className="hero-label uppercase font-extrabold font-nunito text-xs sm:text-sm tracking-[0.35em] sm:tracking-[0.45em] bg-linear-to-r from-[#0ACE9E] to-[#079ACD] bg-clip-text text-transparent mb-4 sm:mb-5">
                            Transformación Digital Empresarial
                        </p>

                        <h1 className="font-nunito font-black tracking-tight mb-6">
<<<<<<< HEAD
                            <span className="hero-title-line block text-4xl sm:text-5xl lg:text-7xl leading-[1.1] text-[#0D1B3E] dark:text-zinc-100">
                                Conecta, atiende
                            </span>
                            <span className="hero-title-line block text-4xl sm:text-5xl lg:text-7xl leading-[1.1] text-[#0D1B3E] dark:text-zinc-100">
                                y vende a
=======
                            <span className="block text-4xl sm:text-5xl lg:text-7xl leading-[1.1] text-[#0D1B3E] dark:text-zinc-100">
                                Automatiza tu operación.
                            </span>
                            <span className="block text-4xl sm:text-5xl lg:text-7xl leading-[1.1] text-[#0D1B3E] dark:text-zinc-100">
                                Transforma tu empresa.
>>>>>>> ac7f39ab9338cad19127a1a5d6645c8af4dd9c00
                            </span>
                            <span
                                className="hero-title-line block text-4xl sm:text-5xl lg:text-7xl leading-[1.1] bg-clip-text text-transparent"
                                style={{
                                    backgroundImage:
                                        'linear-gradient(135deg, #0ACE3C 10%, #079ACD 100%)',
                                }}
                            >
                                Crece sin límites.
                            </span>
                        </h1>

                        <div
                            className="hero-divider h-1 w-20 mb-6 sm:mb-7 rounded-full origin-left"
                            style={{ background: 'linear-gradient(to right, #0ACE3C, #079ACD)' }}
                        />

                        <p className="hero-desc text-base sm:text-lg lg:text-xl text-[#4b5563] dark:text-zinc-400 leading-[1.6] mb-8 sm:mb-10 max-w-xl">
                            Automatiza tu atención y escala tus ventas. Conecta tu empresa a nuestro
                            ecosistema de plataformas con IA y soluciones Fintech listas para
                            transformar tu operación.
                        </p>

                        {/* Botones */}
                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto mb-2 sm:mb-12">
                            <Link
                                href="/soluciones"
                                className="hero-btn w-full sm:w-auto inline-flex justify-center items-center px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold text-white text-sm"
                                style={{
                                    background: 'linear-gradient(135deg, #0ACE3C 0%, #079ACD 100%)',
                                    boxShadow: '0 12px 35px -8px rgba(10,206,60,0.45)',
                                }}
                            >
                                Descubrir soluciones
                            </Link>
                            <Link
                                href="/nosotros"
                                className="hero-btn w-full sm:w-auto inline-flex justify-center items-center px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold text-sm text-[#0D1B3E] dark:text-zinc-100 border-2 border-zinc-200 dark:border-zinc-700 hover:border-[#0ACE3C] transition-colors duration-300"
                            >
                                Conocer el equipo
                            </Link>
                        </div>
                    </div>

                    <div className="flex-1 flex items-end justify-center lg:justify-end w-full relative self-end -mt-4 sm:mt-0">
                        {/* Glow blanco detrás del hombre — solo visible en dark mode */}
                        <div
                            className="absolute hidden dark:block pointer-events-none"
                            style={{
                                right: '-7%',
                                bottom: '0%',
                                width: '420px',
                                height: '580px',
                                background:
                                    'radial-gradient(ellipse at 50% 70%, rgba(255,255,255,0.32) 0%, rgba(255,255,255,0.12) 45%, transparent 75%)',
                                filter: 'blur(22px)',
                            }}
                        />
                        <img
                            src="/img/home/hero.svg"
                            alt="Digyto Hero"
                            className="hero-image h-[45vh] sm:h-[55vh] lg:h-[82vh] w-auto max-w-full lg:max-w-none object-contain object-bottom relative z-10 block"
                        />
                    </div>
                </div>
            </section>

            {/* Global Presence */}
            <section className="global-presence-section relative w-full">
                <div
                    className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-225 h-150 rounded-full opacity-10 blur-3xl"
                    style={{
                        background:
                            'radial-gradient(ellipse, #0ACE9E 0%, #079ACD 60%, transparent 100%)',
                    }}
                />

                <div className="relative w-full">
                    <div className="flex flex-col lg:flex-row items-center">
                        {/* ── Left: map — order-2 en móvil, order-1 en desktop ── */}
                        <div className="order-2 lg:order-1 w-full lg:w-3/5 shrink-0 px-4 sm:px-8 md:px-14 lg:px-16 xl:px-20">
                            <WorldMapClientOnly />
                        </div>

                        {/* ── Right: text content — order-1 en móvil, order-2 en desktop ── */}
                        <div className="global-presence-content order-1 lg:order-2 w-full lg:w-2/5 flex flex-col items-center text-center lg:items-start lg:text-left px-4 sm:px-6 md:px-10 lg:pl-6 lg:pr-16 py-8 lg:py-0">
                            {/* Label */}
                            <p className="uppercase font-extrabold font-nunito text-sm tracking-[0.45em] bg-linear-to-r from-[#0ACE9E] to-[#079ACD] bg-clip-text text-transparent mb-5">
                                Presencia Internacional
                            </p>

                            {/* Headline */}
                            <h2 className="font-nunito font-black text-4xl sm:text-5xl lg:text-5xl leading-[1.1] text-[#0D1B3E] dark:text-zinc-100 mb-6">
                                Opera, escala y crece{' '}
                                <span
                                    className="bg-clip-text text-transparent inline-block"
                                    style={{
                                        backgroundImage:
                                            'linear-gradient(135deg, #0ACE3C 10%, #079ACD 100%)',
                                    }}
                                >
                                    desde cualquier país.
                                </span>
                            </h2>

                            {/* Divider */}
                            <div
                                className="h-1 w-20 mb-7 rounded-full"
                                style={{
                                    background: 'linear-gradient(to right, #0ACE3C, #079ACD)',
                                }}
                            />

                            {/* Subtext */}
                            <p className="text-lg md:text-xl text-[#4b5563] dark:text-zinc-400 leading-relaxed mb-10 max-w-lg">
                                Únete a la red global de Grupo Digyto y despliega tu empresa con el
                                respaldo de una infraestructura de clase mundial.
                            </p>

                            {/* Stats row */}
                            <div className="grid grid-cols-3 gap-6 mb-10 w-full max-w-sm">
                                {STATS.map((stat) => (
                                    <div key={stat.label} className="flex flex-col gap-1">
                                        <span
                                            className="font-nunito font-black text-4xl bg-clip-text text-transparent"
                                            style={{
                                                backgroundImage:
                                                    'linear-gradient(135deg, #0ACE3C 10%, #079ACD 100%)',
                                            }}
                                        >
                                            {stat.value}
                                        </span>
                                        <span className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-zinc-400">
                                            {stat.label}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            {/* CTA button */}
                            <Link
                                href="/nosotros"
                                className="inline-flex items-center gap-3 px-10 py-4 rounded-xl font-bold text-white text-sm transition-transform duration-200 hover:scale-[1.03]"
                                style={{
                                    background: 'linear-gradient(135deg, #0ACE3C 0%, #079ACD 100%)',
                                    boxShadow: '0 12px 35px -8px rgba(10,206,60,0.45)',
                                }}
                            >
                                Conoce nuestra red global
                                <svg
                                    className="w-4 h-4"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={2.5}
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                                    />
                                </svg>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mercados */}
            <MercadosSection />

            {/* Ecosistema */}
            <EcosistemasSection />

            {/* Resultados */}
            <section className="resultados-section relative py-16 sm:py-20 lg:py-24 px-4 sm:px-6 md:px-10">
                <div
                    className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-200 h-80 rounded-full opacity-10 blur-3xl"
                    style={{
                        background:
                            'radial-gradient(ellipse, #079ACD 0%, #0ACE3C 60%, transparent 100%)',
                    }}
                />

                <div className="relative max-w-7xl mx-auto">
                    <div className="resultados-header text-center mb-14">
                        <p className="uppercase font-extrabold font-nunito text-sm tracking-[0.45em] bg-linear-to-r from-[#0ACE9E] to-[#079ACD] bg-clip-text text-transparent mb-4">
                            Resultados reales
                        </p>
                        <h2 className="font-nunito font-black text-4xl sm:text-5xl lg:text-6xl leading-[1.1] text-[#0D1B3E] dark:text-zinc-100 mb-4">
                            Creamos ecosistemas de soluciones digitales para{' '}
                            <span
                                className="bg-clip-text text-transparent"
                                style={{
                                    backgroundImage:
                                        'linear-gradient(135deg, #0ACE3C 10%, #079ACD 100%)',
                                }}
                            >
                                escalar cada área estratégica
                            </span>{' '}
                            de tu negocio.
                        </h2>
                        <div
                            className="h-1 w-20 rounded-full mx-auto mt-6"
                            style={{ background: 'linear-gradient(to right, #0ACE3C, #079ACD)' }}
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            {
                                slug: 'digybot',
                                categoria: 'DigyBot',
                                subcategoria: 'Ventas y Conversación',
                                numero: '96%',
                                desc: 'De tasa de apertura y respuesta en ventas automatizadas por WhatsApp.',
                                color: '#0ACE3C',
                            },
                            {
                                slug: 'digyconta',
                                categoria: 'DigyConta',
                                subcategoria: 'Fiscal y Contable',
                                numero: '100%',
                                desc: 'De precisión y control en la automatización de tu cumplimiento fiscal ante el SAT.',
                                color: '#079ACD',
                            },
                            {
                                slug: 'crm',
                                categoria: 'Integración CRM',
                                subcategoria: 'Gestión de Clientes',
                                numero: '10x',
                                desc: 'Mayor eficiencia en el seguimiento de prospectos centralizando toda tu data.',
                                color: '#7C3AED',
                            },
                            {
                                slug: '3c',
                                categoria: 'Digyto 3C',
                                subcategoria: 'Contact Center y Telecom',
                                numero: '-60%',
                                desc: 'En tiempos de espera al optimizar la infraestructura omnicanal de tu operación.',
                                color: '#0ACE9E',
                            },
                        ].map((item) => (
                            <div
                                key={item.slug}
                                className="resultado-card relative flex flex-col rounded-3xl p-8 overflow-hidden bg-[#F5F4F0] border border-zinc-200 dark:border-0 shadow-lg dark:shadow-none"
                            >
                                <div
                                    className="absolute inset-0 rounded-3xl hidden dark:block pointer-events-none"
                                    style={{
                                        backgroundImage: 'url(/img/backgrounds/bg_atombio.png)',
                                        backgroundSize: 'cover',
                                        backgroundPosition: 'center',
                                        boxShadow: `0 2px 0px 0 ${item.color}55 inset, 0 -1px 0px 0 rgba(255,255,255,0.04) inset, 0 8px 40px -8px ${item.color}33, 0 1px 0 0 rgba(255,255,255,0.10)`,
                                        borderRadius: 'inherit',
                                    }}
                                />
                                <div className="relative z-10 flex flex-col h-full">
                                    <div className="mb-6">
                                        <p
                                            className="font-nunito font-black text-lg"
                                            style={{ color: item.color }}
                                        >
                                            {item.categoria}
                                        </p>
                                        <p className="text-zinc-500 dark:text-zinc-400 text-xs uppercase tracking-widest font-semibold mt-0.5">
                                            {item.subcategoria}
                                        </p>
                                    </div>
                                    <div
                                        className="font-nunito font-black text-5xl sm:text-6xl lg:text-7xl leading-none mb-6 bg-clip-text text-transparent"
                                        style={{
                                            backgroundImage: `linear-gradient(135deg, ${item.color} 0%, ${item.color}99 100%)`,
                                        }}
                                    >
                                        {item.numero}
                                    </div>
                                    <div
                                        className="h-px w-full mb-6 opacity-30"
                                        style={{ background: item.color }}
                                    />
                                    <p className="text-[#1a2b4a] dark:text-white text-base leading-relaxed">
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    )
}
