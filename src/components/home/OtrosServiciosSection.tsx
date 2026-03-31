'use client'

import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

type Service = {
    id: string
    title: string
    desc: string
    action: string
    color: string
    img?: string
    features?: Array<{ title: string; desc: string }>
}

const SERVICIOS: Service[] = [
    {
        id: '01',
        title: 'Computación en la nube',
        desc: 'Definición y adopción de servicios en la nube híbrida o pública con AWS y Azure.',
        action: 'Quiero saber más',
        color: '#079ACD',
        img: '/soluciones/img-telefonia.png',
    },
    {
        id: '02',
        title: 'Desarrollo de apps',
        desc: 'Aplicaciones móviles nativas (iOS, Android) o multiplataforma (Xamarin) y modernización de aplicaciones empresariales en la nube.',
        action: 'Quiero saber más',
        color: '#0ACE3C',
        img: '/soluciones/img-digybot.png',
    },
    {
        id: '03',
        title: 'Estrategia digital',
        desc: 'Alineamos objetivos de negocio y TI, analizamos el estatus tecnológico y creamos un mapa de ruta alcanzable con resultados en el corto plazo.',
        action: 'Quiero saber más',
        color: '#0ACE9E',
        img: '/soluciones/AdminCallCenter.png',
    },
    {
        id: '04',
        title: 'Gestión de datos',
        desc: 'Los datos son el nuevo petróleo: los encontramos, extraemos, refinamos y monetizamos mediante un gobierno de datos efectivo.',
        action: 'Quiero saber más',
        color: '#10B981',
        img: '/soluciones/img-mineria.png',
    },
    {
        id: '05',
        title: 'Las personas como servicio',
        desc: 'Equipos de profesionales digitales por suscripción, ampliables y disponibles full time o part time dentro de sus oficinas, sin perder el control de sus proyectos.',
        action: 'Quiero saber más',
        color: '#3B82F6',
        img: '/soluciones/img-crmdigyto.png',
    },
]

export default function OtrosServiciosSection() {
    const sectionRef = useRef<HTMLElement>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Animación de entrada de los textos sticky de la izquierda
            gsap.fromTo(
                '.sol-header',
                { opacity: 0, x: -40 },
                {
                    opacity: 1,
                    x: 0,
                    duration: 1.2,
                    stagger: 0.15,
                    ease: 'power4.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 80%',
                    },
                },
            )

            // Entrada agresiva de las tarjetas en la derecha
            gsap.fromTo(
                '.sol-card',
                { opacity: 0, y: 120, scale: 0.9, rotateX: 10 },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    rotateX: 0,
                    duration: 1,
                    stagger: 0.2,
                    ease: 'back.out(1.1)',
                    scrollTrigger: {
                        trigger: '.sol-grid',
                        start: 'top 75%',
                    },
                },
            )
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={sectionRef}
            className="relative py-24 md:py-40 bg-transparent w-full perspective-1000"
        >
            {/* Invertimos el layout: tarjetas a la izquierda, texto sticky a la derecha */}
            <div className="w-full max-w-[1800px] mx-auto px-6 md:px-12 lg:px-20 xl:px-24 flex flex-col lg:flex-row-reverse gap-16 lg:gap-24 relative">
                {/* Texto sticky a la derecha */}
                <div className="lg:w-[38%] xl:w-[34%] flex-shrink-0">
                    <div className="sticky top-24 md:top-32 lg:top-40 text-right">
                        <p className="uppercase font-extrabold font-nunito text-base md:text-xl tracking-[0.5em] bg-linear-to-r from-[#0ACE9E] to-[#079ACD] bg-clip-text text-transparent mb-6 sol-header">
                            Otros Servicios
                        </p>
                        <h2 className="text-4xl md:text-5xl lg:text-[4rem] xl:text-[4.5rem] font-extrabold font-nunito tracking-tight text-slate-800 dark:text-zinc-100 sol-header leading-[1.05] mb-8">
                            Servicios que impulsan
                        </h2>
                        <p className="text-lg text-slate-500 dark:text-zinc-400 leading-relaxed font-medium sol-header max-w-sm ml-auto mb-10">
                            Un portafolio integral para acompañar tus iniciativas de nube, apps,
                            estrategia, datos y talento, siempre con foco en resultados de negocio.
                        </p>
                    </div>
                </div>

                {/* Tarjetas a la izquierda */}
                <div className="lg:w-[62%] xl:w-[66%] sol-grid flex flex-col gap-8 md:gap-16 relative z-10 w-full pt-4 lg:pt-0">
                    {SERVICIOS.map((sol) => (
                        <div
                            key={sol.id}
                            className="sol-card group relative p-8 md:p-12 rounded-[2rem] bg-white/40 dark:bg-zinc-900/40 backdrop-blur-xl border border-white/60 dark:border-zinc-800/60 overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.04)]"
                            style={{
                                transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                                transformStyle: 'preserve-3d',
                            }}
                        >
                            {/* Hover Neon Gradient Ambient */}
                            <div
                                className="absolute inset-0 opacity-0 group-hover:opacity-[0.05] dark:group-hover:opacity-[0.10] transition-opacity duration-700 pointer-events-none"
                                style={{
                                    background: `radial-gradient(circle at 100% 100%, ${sol.color}, transparent 60%)`,
                                }}
                            />

                            {/* Glow Line Decor */}
                            <div
                                className="absolute top-0 left-0 w-full h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"
                                style={{
                                    background: `linear-gradient(90deg, ${sol.color}, transparent)`,
                                }}
                            />

                            {/* IMAGEN CIRCULAR EN LA ESQUINA INFERIOR DERECHA */}
                            {sol.img && (
                                <div className="absolute -bottom-10 -right-10 md:-bottom-20 md:-right-20 w-48 h-48 md:w-80 md:h-80 lg:w-[400px] lg:h-[400px] rounded-full overflow-hidden border-[6px] border-white/20 dark:border-white/5 shadow-2xl z-0 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:-translate-y-12">
                                    <img
                                        src={sol.img}
                                        alt={sol.title}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            )}

                            <div className="relative z-10 flex flex-col md:flex-row gap-6 md:gap-10">
                                {/* Content Body */}
                                <div className="max-w-[70%]">
                                    <h3 className="text-2xl md:text-3xl font-bold font-nunito text-slate-800 dark:text-zinc-100 mb-5 group-hover:translate-x-3 transition-transform duration-500">
                                        {sol.title}
                                    </h3>
                                    <p className="text-base md:text-lg text-slate-600 dark:text-zinc-400 leading-relaxed max-w-lg mb-6 group-hover:text-slate-700 dark:group-hover:text-zinc-300 transition-colors duration-500">
                                        {sol.desc}
                                    </p>

                                    {/* Features List (if available) */}
                                    {sol.features && sol.features.length > 0 && (
                                        <div className="flex flex-col gap-4 mb-8">
                                            {sol.features.map((feature, idx) => (
                                                <div key={idx} className="flex gap-4">
                                                    <div
                                                        className="mt-1 flex-shrink-0 opacity-70"
                                                        style={{ color: sol.color }}
                                                    >
                                                        <svg
                                                            className="w-5 h-5"
                                                            fill="none"
                                                            viewBox="0 0 24 24"
                                                            stroke="currentColor"
                                                        >
                                                            <path
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                                strokeWidth={2}
                                                                d="M5 13l4 4L19 7"
                                                            />
                                                        </svg>
                                                    </div>
                                                    <div>
                                                        <h4 className="font-bold text-slate-800 dark:text-zinc-200 text-base">
                                                            {feature.title}
                                                        </h4>
                                                        <p className="text-sm text-slate-500 dark:text-zinc-500 mt-1">
                                                            {feature.desc}
                                                        </p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {/* Action Link */}
                                    <div
                                        className={`inline-flex items-center gap-3 font-bold text-sm tracking-wider uppercase cursor-pointer ${!sol.features ? 'mt-4' : ''}`}
                                        style={{ color: sol.color }}
                                    >
                                        <span className="relative overflow-hidden group/link">
                                            {sol.action || 'Saber más'}
                                            <span className="absolute left-0 bottom-0 w-full h-px bg-current translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
                                        </span>
                                        <div className="w-8 h-8 rounded-full border border-current flex items-center justify-center group-hover:translate-x-3 transition-transform duration-500">
                                            <svg
                                                className="w-4 h-4 ml-0.5"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2.5}
                                                    d="M9 5l7 7-7 7"
                                                />
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
