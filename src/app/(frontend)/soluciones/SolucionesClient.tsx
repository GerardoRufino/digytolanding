'use client'

import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'

gsap.registerPlugin(ScrollTrigger)

const HISTORIAS = [
    {
        id: 'historia-telefonia',
        clientName: 'Globex Corp',
        logoInitial: 'G',
        title: 'Telefonía Global y VOIP',
        tagline: 'Comunícate sin fronteras',
        desc: 'Escala tu negocio a nivel nacional y global con nuestras soluciones avanzadas en telefonía corporativa en la nube. Aumenta tu productividad y asegura una comunicación fluida.',
        features: [
            { title: 'Números virtuales', desc: 'Presencia local en México, EE. UU. y el mundo.' },
            {
                title: 'Telefonía VOIP',
                desc: 'Llamadas por internet simples, seguras y de bajo costo.',
            },
            {
                title: 'Campañas SMS',
                desc: 'Llega directo al bolsillo de tus clientes con envíos masivos.',
            },
        ],
        action: 'Ver historia completa',
        color: '#0ACE3C',
    },
    {
        id: 'historia-digybot',
        clientName: 'Finnovo Bank',
        logoInitial: 'F',
        title: 'Resolución al Instante',
        tagline: 'Atención 24/7 automatizada',
        desc: 'Transforma la experiencia de tus clientes. Nuestro Chatbot impulsado por inteligencia artificial conversa como un experto y permite realizar transacciones y consultas al instante.',
        features: [
            { title: 'IA Conversacional', desc: 'Entiende contexto, intenciones y emociones.' },
            {
                title: 'Omnicanalidad',
                desc: 'Integración fluida con WhatsApp, Web y Redes Sociales.',
            },
            {
                title: 'Operaciones en tiempo real',
                desc: 'Toma de pedidos, reservas y soporte 24/7.',
            },
        ],
        action: 'Ver historia completa',
        color: '#079ACD',
    },
    {
        id: 'historia-cloud',
        clientName: 'Salud 360',
        logoInitial: 'S',
        title: 'Central Telefónica Escalable',
        tagline: 'Gestión total de tu equipo',
        desc: 'Organiza tu fuerza de ventas y tu equipo de atención al cliente de forma ágil. Accede a las métricas e información completa de tu negocio desde cualquier lugar del mundo.',
        features: [
            {
                title: 'Monitoreo en vivo',
                desc: 'Supervisa llamadas y métricas de agentes al instante.',
            },
            {
                title: 'Enrutamiento Inteligente',
                desc: 'Dirige la llamada al agente más capacitado.',
            },
        ],
        action: 'Ver historia completa',
        color: '#0ACE9E',
    },
    {
        id: 'historia-crm',
        clientName: 'Auto Motors',
        logoInitial: 'A',
        title: 'Ventas y Embudo Optimizados',
        tagline: 'El cliente en el centro',
        desc: 'Potencia tus ventas manteniendo la información de cada prospecto y cliente al alcance de un clic. Automatiza el seguimiento y no pierdas ninguna oportunidad de cierre.',
        features: [
            {
                title: 'Embudos de Venta',
                desc: 'Visualiza en qué etapa se encuentra cada prospecto.',
            },
            { title: 'Automatización de Tareas', desc: 'Recordatorios y correos automatizados.' },
            {
                title: 'Métricas de Desempeño',
                desc: 'Conoce tu ROI y el rendimiento de tus vendedores.',
            },
        ],
        action: 'Ver historia completa',
        color: '#10B981',
    },
    {
        id: 'historia-mineria',
        clientName: 'Data Analytics MX',
        logoInitial: 'D',
        title: 'Minería y Big Data',
        tagline: 'Decisiones basadas en datos',
        desc: 'Convierte grandes volúmenes de datos en información procesable. Analiza patrones, predice tendencias y toma ventaja competitiva en tu industria.',
        features: [
            { title: 'Dashboard Interactivo', desc: 'Visualiza tus KPIs en gráficas modernas.' },
            { title: 'Análisis Predictivo', desc: 'Anticípate al comportamiento de tu mercado.' },
        ],
        action: 'Ver historia completa',
        color: '#3B82F6',
    },
]

export default function SolucionesClient() {
    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Animación del Hero de Soluciones
            gsap.fromTo(
                '.hero-title-line',
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 1, stagger: 0.14, ease: 'expo.out' },
            )
            gsap.fromTo(
                '.hero-desc',
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.8, delay: 0.4, ease: 'expo.out' },
            )

            // ANIMACIÓN PIN Y SCRUB (Estilo timeline)
            const listItems = gsap.utils.toArray('.nav-item') as HTMLElement[]
            const slides = gsap.utils.toArray('.historia-slide') as HTMLElement[]
            const fill = containerRef.current?.querySelector('.timeline-fill') as HTMLElement

            if (listItems.length > 0 && slides.length > 0) {
                // Configurar Timeline con ScrollTrigger Pin y Scrub
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: '.pin-section',
                        start: 'top top',
                        end: '+=' + listItems.length * 100 + '%', // Espacio suficiente para hacer pausas de lectura
                        pin: true,
                        scrub: 1, // Suavidad en el scrub (1 segundo de inercia)
                    },
                })

                // Valor inicial de la barra de progreso vertical
                if (fill) {
                    gsap.set(fill, {
                        scaleY: 1 / listItems.length,
                        transformOrigin: 'top left',
                    })
                }

                listItems.forEach((item, i) => {
                    const previousItem = listItems[i - 1]
                    const activeColor = HISTORIAS[i].color

                    const title = item.querySelector('.nav-title') as HTMLElement

                    let titlePrev: Element | null = null
                    if (previousItem) {
                        titlePrev = previousItem.querySelector('.nav-title')
                    }

                    if (previousItem) {
                        tl.to(title, { color: activeColor, scale: 1.1, x: -10, duration: 0.5 }, i)
                            .to(slides[i], { autoAlpha: 1, y: 0, duration: 0.5 }, '<')
                            .to(
                                titlePrev,
                                { clearProps: 'color', scale: 1, x: 0, duration: 0.5 },
                                '<',
                            )
                            .to(slides[i - 1], { autoAlpha: 0, y: -40, duration: 0.5 }, '<')
                    } else {
                        gsap.set(title, { color: activeColor, scale: 1.1, x: -10 })
                        gsap.set(slides[i], { autoAlpha: 1, y: 0 })
                        gsap.set(slides.slice(1), { autoAlpha: 0, y: 40 })
                    }

                    item.addEventListener('click', () => {
                        const st = tl.scrollTrigger
                        if (st) {
                            const targetTime = i === 0 ? 0.5 : i + 0.75
                            const progress = targetTime / tl.duration()
                            const scrollPos = st.start + (st.end - st.start) * progress
                            window.scrollTo({ top: scrollPos, behavior: 'smooth' })
                        }
                    })
                })
                tl.to({}, { duration: 1 })

                if (fill) {
                    tl.to(
                        fill,
                        {
                            scaleY: 1,
                            transformOrigin: 'top left',
                            ease: 'none',
                            duration: tl.duration(),
                        },
                        0,
                    )
                }
            }
        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        <div ref={containerRef} className="relative z-10 w-full overflow-hidden pb-24">
            <section className="relative pt-40 pb-20 px-6 lg:px-16 flex flex-col items-center justify-center text-center min-h-[50vh]">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] bg-[#0ACE3C] opacity-[0.07] blur-[120px] rounded-full pointer-events-none" />

                <div className="mb-8 lg:mb-10 w-full flex flex-col items-center justify-center text-center">
                    <p className="hero-title-line uppercase font-extrabold font-nunito text-base md:text-xl tracking-[0.5em] bg-linear-to-r from-[#0ACE9E] to-[#079ACD] bg-clip-text text-transparent">
                        Nuestro Impacto
                    </p>
                    <h1 className="hero-title-line text-4xl md:text-5xl lg:text-6xl font-extrabold font-nunito tracking-tight text-slate-800 dark:text-zinc-100 leading-tight mt-3 max-w-4xl">
                        Historias que inspiran
                    </h1>
                </div>
                <p className="hero-desc text-lg md:text-xl text-slate-600 dark:text-zinc-400 max-w-2xl leading-relaxed inline-block">
                    Más que software, construimos relaciones de éxito. Explora los proyectos donde
                    hemos transformado grandes visiones en realidades digitales escalables y
                    rentables.
                </p>
            </section>

            <section className="pin-section w-full h-screen flex flex-col justify-center items-center relative overflow-hidden bg-transparent">
                <div className="content w-full h-[90vh] -translate-y-8 lg:-translate-y-12 max-w-[2000px] mx-auto px-6 lg:px-16 flex items-center relative gap-8 lg:gap-16">
                    <div className="w-[30%] hidden lg:flex lg:w-[25%] xl:w-[20%] relative flex-col justify-center h-full pr-8">
                        <div className="absolute right-0 top-[10%] bottom-[10%] w-[8px] bg-slate-200 dark:bg-zinc-800 rounded-full" />
                        <div className="timeline-fill absolute right-0 top-[10%] w-[8px] h-[80%] bg-gradient-to-b from-[#0ACE9E] to-[#079ACD] rounded-full origin-top" />

                        <ul className="list w-full flex flex-col justify-evenly h-[80%] m-0 p-0 z-10 text-right pr-6 md:pr-10">
                            {HISTORIAS.map((hist, i) => (
                                <li
                                    key={`nav-${hist.id}`}
                                    className="nav-item relative flex flex-col justify-center cursor-pointer items-end transition-transform hover:scale-105 active:scale-95 duration-200"
                                >
                                    <div className="nav-title transition-all origin-right text-slate-400 dark:text-zinc-600">
                                        <h4 className="font-extrabold font-nunito uppercase tracking-[0.2em] text-xs md:text-sm">
                                            {hist.clientName}
                                        </h4>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* ── LADO DERECHO: CONTENIDO SLIDES (75%) ── */}
                    <div
                        className="right w-full lg:w-[75%] xl:w-[80%] h-full relative"
                        style={{ perspective: '1000px' }}
                    >
                        {HISTORIAS.map((hist, i) => (
                            <div
                                key={hist.id}
                                className="historia-slide slide absolute w-full left-0 top-12 lg:top-[15%] invisible opacity-0"
                            >
                                <div className="relative w-full flex flex-col items-center text-center z-10 px-4 xl:px-8">
                                    <img
                                        src="/logos/logo.png"
                                        alt={`Logo de ${hist.clientName}`}
                                        className="h-16 md:h-20 lg:h-24 w-auto object-contain mb-8 lg:mb-12 drop-shadow-sm transition-all"
                                    />

                                    {/* SUBTITULO (Estilo de Impacto Solicitado) */}
                                    <p className="hero-title-line uppercase font-extrabold font-nunito text-base md:text-xl tracking-[0.5em] bg-gradient-to-r from-[#0ACE9E] to-[#079ACD] bg-clip-text text-transparent">
                                        {hist.tagline}
                                    </p>

                                    {/* TITULO */}
                                    <h2 className="hero-title-line text-3xl md:text-5xl lg:text-6xl font-extrabold font-nunito tracking-tight text-slate-800 dark:text-zinc-100 leading-tight mt-3 mb-6 max-w-4xl">
                                        {hist.title}
                                    </h2>

                                    {/* TEXTO DESCRIPTIVO */}
                                    <p className="text-base md:text-lg lg:text-xl text-slate-600 dark:text-zinc-400 font-medium leading-relaxed max-w-3xl">
                                        {hist.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}
