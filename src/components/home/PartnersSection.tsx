'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const PARTNERS = [
    {
        id: 'aws',
        name: 'Amazon Web Services',
        tagline: 'Infraestructura cloud',
        src: '/aws.png',
        color: '#FF9900',
        glow: 'rgba(255,153,0,0.5)',
        glowSoft: 'rgba(255,153,0,0.12)',
    },
    {
        id: 'microsoft',
        name: 'Microsoft',
        tagline: 'Ecosistema empresarial',
        src: '/Microsoft.png',
        color: '#00A4EF',
        glow: 'rgba(0,164,239,0.5)',
        glowSoft: 'rgba(0,164,239,0.12)',
    },
    {
        id: 'meta',
        name: 'Meta',
        tagline: 'Plataformas & publicidad',
        src: '/meta.webp',
        color: '#0081FB',
        glow: 'rgba(0,129,251,0.5)',
        glowSoft: 'rgba(0,129,251,0.12)',
    },
]

export default function PartnersSection() {
    const sectionRef = useRef<HTMLElement>(null)
    // floatRefs apuntan a los HIJOS — separados del wrapper que anima ScrollTrigger
    const floatRefs = useRef<(HTMLDivElement | null)[]>([])
    const glowRefs = useRef<(HTMLDivElement | null)[]>([])

    useEffect(() => {
        const ctx = gsap.context(() => {
            // ── Header ──
            gsap.fromTo(
                '.partners-header',
                { opacity: 0, y: 40 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.9,
                    ease: 'power3.out',
                    scrollTrigger: { trigger: '.partners-header', start: 'top 82%' },
                },
            )

            // ── Separadores entrada ──
            gsap.fromTo(
                '.partner-divider',
                { scaleY: 0, opacity: 0 },
                {
                    scaleY: 1,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: 'power3.out',
                    scrollTrigger: { trigger: '.partners-row', start: 'top 85%' },
                },
            )

            // ── Entrada de los wrappers ──
            gsap.fromTo(
                '.partner-outer',
                { opacity: 0, y: 70, scale: 0.82 },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 1.1,
                    stagger: { each: 0.18, from: 'center' },
                    ease: 'back.out(1.5)',
                    scrollTrigger: { trigger: '.partner-outer', start: 'top 85%' },
                    onComplete() {
                        // ── Float en los HIJOS (no en los wrappers) ──
                        floatRefs.current.forEach((el, i) => {
                            if (!el) return
                            gsap.to(el, {
                                y: -18,
                                duration: 2.4 + i * 0.55,
                                ease: 'sine.inOut',
                                repeat: -1,
                                yoyo: true,
                                delay: i * 0.75,
                            })
                        })
                    },
                },
            )

            // ── Glow pulse (independiente) ──
            glowRefs.current.forEach((el, i) => {
                if (!el) return
                gsap.to(el, {
                    opacity: 0.85,
                    scale: 1.35,
                    duration: 2.2 + i * 0.4,
                    ease: 'sine.inOut',
                    repeat: -1,
                    yoyo: true,
                    delay: i * 0.9,
                })
            })

            // ── Anillos orbitales ──
            gsap.to('.orbit-cw', {
                rotation: 360,
                duration: 14,
                ease: 'none',
                repeat: -1,
                stagger: { each: 1.8 },
            })
            gsap.to('.orbit-ccw', {
                rotation: -360,
                duration: 20,
                ease: 'none',
                repeat: -1,
                stagger: { each: 2.2 },
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    const handleEnter = (i: number) => {
        const fl = floatRefs.current[i]
        if (!fl) return
        gsap.to(fl.querySelector('img'), { scale: 1.12, duration: 0.4, ease: 'power2.out' })
        gsap.to(fl.querySelector('.partner-info'), {
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: 'power2.out',
        })
        gsap.to(glowRefs.current[i], { opacity: 1, scale: 1.6, duration: 0.5 })
    }

    const handleLeave = (i: number) => {
        const fl = floatRefs.current[i]
        if (!fl) return
        gsap.to(fl.querySelector('img'), { scale: 1, duration: 0.4, ease: 'power2.out' })
        gsap.to(fl.querySelector('.partner-info'), { opacity: 0, y: 12, duration: 0.3 })
        gsap.to(glowRefs.current[i], { opacity: 0.35, scale: 1, duration: 0.5 })
    }

    return (
        <section ref={sectionRef} className="relative py-36 bg-transparent">
            {/* Subtle center glow — only visible in dark mode */}
            <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] rounded-full blur-[130px] opacity-0 dark:opacity-[0.06] pointer-events-none"
                style={{ background: 'linear-gradient(90deg, #0ACE3C, #079ACD)' }}
            />

            <div className="relative z-10 w-full px-8 md:px-16 lg:px-24">
                {/* Header */}
                <div className="partners-header text-center mb-28">
                    <p className="uppercase font-extrabold font-nunito text-base md:text-xl tracking-[0.5em] bg-linear-to-r from-[#0ACE9E] to-[#079ACD] bg-clip-text text-transparent mb-5">
                        Tecnología que nos respalda
                    </p>
                    <h2 className="text-4xl md:text-5xl font-extrabold font-nunito text-slate-800 dark:text-zinc-100 mb-5">
                        Partners estratégicos
                    </h2>
                    <p className="text-base text-slate-500 dark:text-zinc-400 max-w-md mx-auto leading-relaxed">
                        Construimos sobre las plataformas más confiables del mundo para garantizar
                        soluciones de nivel enterprise en cada proyecto.
                    </p>
                </div>

                {/* Partners row */}
                <div className="partners-row flex flex-wrap md:flex-nowrap items-center justify-center md:justify-between gap-y-16 md:gap-4">
                    {PARTNERS.map((partner, i) => (
                        <div key={partner.id} className="contents">
                            {/* Divider entre logos */}
                            {i > 0 && (
                                <div
                                    className="partner-divider hidden md:block shrink-0 w-px h-24 origin-center"
                                    style={{
                                        background:
                                            'linear-gradient(to bottom, transparent, rgba(255,255,255,0.12), transparent)',
                                    }}
                                />
                            )}

                            {/* Outer wrapper — ScrollTrigger entrance aquí */}
                            <div
                                className={`partner-outer flex justify-center md:flex-1 ${
                                    i === 2 ? 'w-full md:w-auto pt-6 md:pt-0' : 'w-1/2 md:w-auto'
                                }`}
                            >
                                {/* Float target — HIJO separado del wrapper */}
                                <div
                                    ref={(el) => {
                                        floatRefs.current[i] = el
                                    }}
                                    className="relative flex flex-col items-center gap-7 cursor-default select-none"
                                    onMouseEnter={() => handleEnter(i)}
                                    onMouseLeave={() => handleLeave(i)}
                                >
                                    {/* Anillos orbitales */}
                                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none scale-[0.65] md:scale-100">
                                        <div
                                            className="orbit-cw absolute rounded-full border border-dashed"
                                            style={{
                                                width: 220,
                                                height: 220,
                                                borderColor: `${partner.color}30`,
                                            }}
                                        />
                                        <div
                                            className="orbit-ccw absolute rounded-full border border-dotted"
                                            style={{
                                                width: 290,
                                                height: 290,
                                                borderColor: `${partner.color}18`,
                                            }}
                                        />
                                    </div>

                                    {/* Glow halo */}
                                    <div
                                        ref={(el) => {
                                            glowRefs.current[i] = el
                                        }}
                                        className="absolute rounded-full blur-3xl opacity-35 pointer-events-none"
                                        style={{
                                            width: 200,
                                            height: 200,
                                            background: partner.glow,
                                            top: '50%',
                                            left: '50%',
                                            translate: '-50% -50%',
                                        }}
                                    />

                                    {/* Logo */}
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={partner.src}
                                        alt={partner.name}
                                        className="relative z-10 object-contain w-32 h-20 md:w-48 lg:w-[300px] md:h-[160px]"
                                    />

                                    {/* Info — hover reveal */}
                                    <div className="partner-info flex flex-col items-center gap-1 opacity-0 translate-y-3 relative z-10">
                                        <p className="text-sm font-bold text-white tracking-wide">
                                            {partner.name}
                                        </p>
                                        <p
                                            className="text-xs font-semibold uppercase tracking-widest"
                                            style={{ color: partner.color }}
                                        >
                                            {partner.tagline}
                                        </p>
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
