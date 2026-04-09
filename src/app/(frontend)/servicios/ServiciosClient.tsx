'use client'

import React, { useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

const SERVICIOS = [
    {
        titulo: 'Cloud Computing',
        desc: 'Definición y adopción de servicios en la nube híbrida o pública. Proveemos infraestructura cloud bajo demanda, adaptada a las necesidades y escala de tu operación. AWS y AZURE.',
        color: '#0ACE3C',
        img: '/img/servicios/cloudes.jpg',
        puntos: [
            'Migración a AWS y Azure',
            'Arquitectura de nube híbrida o pública',
            'Renta de servidores y recursos a la medida',
            'Optimización de costos en la nube',
            'Alta disponibilidad y recuperación ante desastres',
            'Infraestructura escalable según tu demanda',
        ],
    },
    {
        titulo: 'Desarrollo de Apps',
        desc: 'Diseñamos y desarrollamos aplicaciones móviles y empresariales de alto rendimiento, nativas o multiplataforma, con las últimas tecnologías del mercado.',
        color: '#079ACD',
        img: '/img/servicios/apps.jpg',
        puntos: [
            'Apps nativas Android con Kotlin',
            'Apps nativas iOS con Swift',
            'Desarrollo cross platform con Flutter y React Native',
            'Aplicaciones web progresivas (PWA)',
            'Modernización y migración de aplicaciones legacy',
            'Arquitectura de microservicios y APIs REST/GraphQL',
        ],
    },
    {
        titulo: 'Estrategia Digital',
        desc: 'Alineamos los objetivos del negocio con los de TI, analizando el estatus tecnológico actual para construir un mapa de ruta enfocado en resultados concretos y medibles.',
        color: '#7C3AED',
        img: '/img/servicios/estrategia.jpg',
        puntos: [
            'Assessment tecnológico y diagnóstico 360°',
            'Roadmap de transformación digital por etapas',
            'Alineación estratégica negocio-tecnología',
            'Definición de KPIs y métricas de éxito',
            'Gestión del cambio organizacional',
            'Consultoría en adopción de nuevas tecnologías',
        ],
    },
    {
        titulo: 'Data Management',
        desc: 'Los datos son el activo más valioso de tu empresa. Diseñamos un gobierno de datos robusto para extraer, refinar, distribuir y monetizar la información estratégica de tu negocio.',
        color: '#0ACE9E',
        img: '/img/servicios/data.jpg',
        puntos: [
            'Gobierno y arquitectura de datos empresarial',
            'Diseño de pipelines ETL y ELT escalables',
            'Dashboards de Business Intelligence en tiempo real',
            'Analítica avanzada e inteligencia artificial predictiva',
            'Data Lakes y Data Warehouses en la nube',
            'Cumplimiento normativo y seguridad de datos',
        ],
    },
    {
        titulo: 'People as a Service',
        desc: 'Pon a tu disposición equipos de profesionales tech altamente calificados por suscripción, sin los costos y tiempos de un proceso de contratación tradicional.',
        color: '#F59E0B',
        img: '/img/servicios/people.jpg',
        puntos: [
            'Developers, QA, DevOps y Arquitectos por suscripción',
            'Modalidad full time, part time u horas',
            'Disponibilidad on-site o remoto',
            'Incorporación en menos de 72 horas',
            'Sin costos de reclutamiento, nómina ni prestaciones',
            'Escalado y reducción de equipo según tu demanda',
        ],
    },
    {
        titulo: 'Minería de Datos',
        desc: 'Transformamos grandes volúmenes de datos en inteligencia accionable. Centraliza la información de tu negocio y accede a ella desde cualquier lugar, en tiempo real.',
        color: '#6366F1',
        img: '/img/servicios/mineria.jpg',
        puntos: [
            'Extracción y procesamiento de grandes volúmenes de datos',
            'Identificación de patrones y tendencias de negocio',
            'Organización de fuerza de ventas y atención al cliente',
            'Acceso a información centralizada desde cualquier dispositivo',
            'Modelos predictivos para toma de decisiones',
            'Reportes inteligentes y visualización de datos avanzada',
        ],
    },
]

const STATS = [
    { value: '10+', label: 'Años de experiencia' },
    { value: '19', label: 'Países con presencia' },
    { value: '600K+', label: 'Clientes gestionados' },
    { value: '98%', label: 'Satisfacción del cliente' },
]

export default function ServiciosClient() {
    const mainRef = useRef<HTMLElement>(null)
    const heroRef = useRef<HTMLDivElement>(null)
    const glowRef = useRef<HTMLDivElement>(null)
    const contentRef = useRef<HTMLDivElement>(null)
    const statsRef = useRef<HTMLDivElement>(null)
    const cardsRef = useRef<(HTMLDivElement | null)[]>([])

    useEffect(() => {
        const ctx = gsap.context(() => {
            // 1. Animación de entrada fluida para el Hero (Split/Stagger)
            gsap.fromTo(
                contentRef.current?.children ?? [],
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    stagger: 0.15,
                    ease: 'power2.out',
                    delay: 0.1,
                },
            )

            // 2. Movimiento orgánico del fondo (Glow) siguiendo el ratón
            const onMouseMove = (e: MouseEvent) => {
                if (!heroRef.current || !glowRef.current) return
                const { left, top, width, height } = heroRef.current.getBoundingClientRect()
                const x = (e.clientX - left) / width - 0.5
                const y = (e.clientY - top) / height - 0.5
                gsap.to(glowRef.current, {
                    x: x * 150,
                    y: y * 150,
                    duration: 2,
                    ease: 'power2.out',
                })
            }
            window.addEventListener('mousemove', onMouseMove)

            // 3. Aparición de Stats al hacer scroll
            gsap.fromTo(
                statsRef.current?.children ?? [],
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: statsRef.current,
                        start: 'top 85%',
                    },
                },
            )

            // 4. Efecto Focus ("Spotlight") en Tarjetas de Servicios
            const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[]

            cards.forEach((card, i) => {
                // Entrada ScrollTrigger
                gsap.fromTo(
                    card,
                    { opacity: 0, y: 50 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: card,
                            start: 'top 90%',
                        },
                        delay: (i % 3) * 0.1,
                    },
                )

                // Extraer color de la tarjeta desde el dataset o usar default
                const cardColor = card.dataset.color || '#079ACD'

                // Efecto Spotlight en Hover
                const onCardEnter = () => {
                    // Resaltar la tarjeta actual
                    gsap.to(card, {
                        scale: 1.05,
                        zIndex: 10,
                        duration: 0.4,
                        ease: 'power2.out',
                        boxShadow: `0 20px 40px -10px ${cardColor}40`,
                        borderColor: cardColor,
                    })

                    // Atenuar (dim) las demás
                    const siblings = cards.filter((c) => c !== card)
                    gsap.to(siblings, {
                        opacity: 0.4,
                        scale: 0.95,
                        filter: 'blur(2px)',
                        duration: 0.4,
                        ease: 'power2.out',
                    })
                }

                const onCardLeave = () => {
                    // Restaurar todas las tarjetas
                    gsap.to(cards, {
                        scale: 1,
                        opacity: 1,
                        zIndex: 1,
                        filter: 'blur(0px)',
                        duration: 0.4,
                        ease: 'power2.out',
                        boxShadow: 'none',
                        clearProps: 'borderColor',
                    })
                }

                card.addEventListener('mouseenter', onCardEnter)
                card.addEventListener('mouseleave', onCardLeave)

                return () => {
                    card.removeEventListener('mouseenter', onCardEnter)
                    card.removeEventListener('mouseleave', onCardLeave)
                }
            })

            // Animación del Banner CTA final
            gsap.from('.cta-banner > *', {
                scrollTrigger: {
                    trigger: '.cta-section',
                    start: 'top 85%',
                },
                y: 20,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: 'power3.out',
            })

            return () => {
                window.removeEventListener('mousemove', onMouseMove)
            }
        }, mainRef)

        return () => ctx.revert()
    }, [])

    return (
        <main ref={mainRef} className="relative bg-transparent min-h-screen">
            {/* Hero */}
            <section
                ref={heroRef}
                className="relative pt-14 pb-20 px-6 lg:px-16 flex flex-col items-center justify-center text-center"
            >
                <div
                    ref={glowRef}
                    className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[50vw] max-w-[900px] rounded-full opacity-[0.07] blur-[120px] will-change-transform"
                    style={{
                        background:
                            'radial-gradient(ellipse, #079ACD 0%, #0ACE3C 60%, transparent 100%)',
                    }}
                />

                <div ref={contentRef} className="relative z-10 flex flex-col items-center">
                    <p className="uppercase font-extrabold font-nunito text-base md:text-xl tracking-[0.5em] bg-gradient-to-r from-[#0ACE9E] to-[#079ACD] bg-clip-text text-transparent mb-4">
                        Nuestros Servicios
                    </p>

                    <h1 className="font-nunito font-black text-4xl md:text-5xl lg:text-6xl leading-[1.1] text-[#0D1B3E] dark:text-zinc-100 tracking-tight mb-6 max-w-4xl">
                        Todo lo que tu empresa necesita para{' '}
                        <span
                            className="bg-clip-text text-transparent"
                            style={{
                                backgroundImage:
                                    'linear-gradient(135deg, #0ACE3C 10%, #079ACD 100%)',
                            }}
                        >
                            operar al máximo.
                        </span>
                    </h1>

                    <div
                        className="h-1 w-20 rounded-full mb-6 origin-left"
                        style={{ background: 'linear-gradient(to right, #0ACE3C, #079ACD)' }}
                    />

                    <p className="text-lg md:text-xl text-slate-600 dark:text-zinc-400 max-w-2xl leading-relaxed mb-10">
                        Desde cloud hasta equipos bajo demanda, cubrimos cada etapa de tu
                        transformación digital con expertos listos para actuar.
                    </p>

                    <a
                        href="#servicios"
                        onClick={(e) => {
                            e.preventDefault()
                            gsap.to(window, {
                                duration: 1.2,
                                scrollTo: { y: '#servicios', offsetY: 50 },
                                ease: 'power3.inOut',
                            })
                        }}
                        className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-white text-sm transition-transform duration-200 hover:scale-[1.03]"
                        style={{
                            background: 'linear-gradient(135deg, #0ACE3C 0%, #079ACD 100%)',
                            boxShadow: '0 12px 35px -8px rgba(10,206,60,0.45)',
                        }}
                    >
                        Explorar servicios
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
                                d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                            />
                        </svg>
                    </a>
                </div>
            </section>

            {/* Stats */}
            <section className="relative px-6 lg:px-16 pb-16">
                <div
                    ref={statsRef}
                    className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {STATS.map((stat) => (
                        <div key={stat.label} className="flex flex-col items-center text-center">
                            <span
                                className="font-nunito font-black text-4xl sm:text-5xl bg-clip-text text-transparent mb-1"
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
            </section>

            {/* Cards de servicios */}
            <section id="servicios" className="relative px-6 lg:px-16 pb-24">
                <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {SERVICIOS.map((s, i) => (
                        <div
                            key={s.titulo}
                            ref={(el) => {
                                if (el) cardsRef.current[i] = el
                            }}
                            data-color={s.color}
                            className="relative group flex flex-col rounded-3xl p-8 bg-[#F5F4F0] border border-zinc-200 dark:border-0 shadow-lg dark:shadow-none overflow-hidden transition-transform duration-300 hover:-translate-y-2"
                        >
                            {/* Dark overlay */}
                            <div
                                className="absolute inset-0 rounded-3xl hidden dark:block pointer-events-none"
                                style={{
                                    backgroundImage: 'url(/img/backgrounds/bg_atombio.png)',
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                    boxShadow: `0 2px 0px 0 ${s.color}55 inset, 0 8px 40px -8px ${s.color}33`,
                                    borderRadius: 'inherit',
                                }}
                            />
                            <div className="relative z-10 flex flex-col h-full items-center text-center">
                                {/* Imagen */}
                                {s.img && (
                                    <div className="relative w-full h-44 rounded-2xl overflow-hidden mb-5 shrink-0">
                                        <Image
                                            src={s.img}
                                            alt={s.titulo}
                                            fill
                                            sizes="(max-width: 640px) 100vw, 50vw"
                                            className="object-cover"
                                        />
                                    </div>
                                )}
                                {/* Title */}
                                <h3 className="font-nunito font-black text-xl mb-2 text-[#0D1B3E] dark:text-zinc-100">
                                    {s.titulo}
                                </h3>

                                {/* Divider */}
                                <div
                                    className="h-px w-full mb-4 opacity-30"
                                    style={{ background: s.color }}
                                />

                                {/* Description */}
                                <p className="text-[#1a2b4a] dark:text-white text-sm leading-relaxed mb-5">
                                    {s.desc}
                                </p>

                                {/* Bullet points */}
                                <ul className="flex flex-col gap-2 w-full text-left">
                                    {s.puntos.map((punto) => (
                                        <li key={punto} className="flex items-start gap-2">
                                            <svg
                                                className="mt-0.5 w-4 h-4 shrink-0"
                                                viewBox="0 0 16 16"
                                                fill="none"
                                            >
                                                <path
                                                    d="M3 8.5l3 3 7-7"
                                                    stroke={s.color}
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                />
                                            </svg>
                                            <span className="text-[#1a2b4a] dark:text-white text-sm leading-snug">
                                                {punto}
                                            </span>
                                        </li>
                                    ))}
                                </ul>

                                {/* Botón */}
                                <div className="mt-auto pt-5 w-full">
                                    <div className="relative group/btn">
                                        {/* Glow de fondo */}
                                        <div
                                            className="absolute -inset-1 rounded-xl blur-md opacity-0 group-hover/btn:opacity-60 transition-opacity duration-300 pointer-events-none"
                                            style={{ background: s.color }}
                                        />
                                        <button
                                            className="relative group/btn w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm transition-all duration-200 hover:scale-[1.04] active:scale-[0.97] [color:var(--c)] hover:[color:white]"
                                            style={
                                                {
                                                    '--c': s.color,
                                                    background: s.color + '18',
                                                    border: `1.5px solid ${s.color}80`,
                                                } as React.CSSProperties
                                            }
                                        >
                                            Saber más
                                            <svg
                                                className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1"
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
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Banner */}
            <section className="cta-section relative pb-24 mt-10">
                <div
                    className="cta-banner relative w-full overflow-hidden px-10 py-16 flex flex-col items-center text-center"
                    style={{ background: 'linear-gradient(135deg, #0ACE3C 0%, #079ACD 100%)' }}
                >
                    {/* bg_atombio overlay */}
                    <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                            backgroundImage: 'url(/img/backgrounds/bg_atombio.png)',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            opacity: 0.12,
                        }}
                    />
                    {/* Glow interior */}
                    <div
                        className="pointer-events-none absolute inset-0 opacity-20"
                        style={{
                            background:
                                'radial-gradient(ellipse at 50% 0%, white 0%, transparent 60%)',
                        }}
                    />
                    <p className="uppercase font-extrabold font-nunito text-sm tracking-[0.45em] text-white/80 mb-4">
                        ¿Listo para empezar?
                    </p>
                    <h2 className="font-nunito font-black text-3xl sm:text-4xl lg:text-5xl text-white leading-tight mb-6 max-w-2xl">
                        Hablemos de cómo transformar tu empresa.
                    </h2>
                    <p className="text-white/80 text-lg max-w-xl mb-8 leading-relaxed">
                        Un experto de Digyto analizará tu operación y te propondrá el servicio ideal
                        sin costo y sin compromiso.
                    </p>
                    <Link
                        href="https://wa.me/5215500000000"
                        target="_blank"
                        className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-sm bg-white text-[#0D1B3E] transition-transform duration-200 hover:scale-[1.03]"
                        style={{ boxShadow: '0 12px 35px -8px rgba(0,0,0,0.25)' }}
                    >
                        Agendar consulta gratuita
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
            </section>
        </main>
    )
}
