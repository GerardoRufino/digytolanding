'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const PILARES = [
    {
        id: 'transformacion',
        label: 'Pilar 01',
        number: '01',
        headline: 'Transformación',
        description:
            'En Digyto, ayudamos a negocios en su transformación digital; diseñamos estrategias e implementamos tecnologías innovadoras que generen nuevas experiencias para sus clientes.',
        accent: '#0ACE3C',
        accentSoft: 'rgba(10,206,60,0.10)',
        accentBorder: 'rgba(10,206,60,0.25)',
        icon: (
            <svg
                viewBox="0 0 64 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-24 h-24"
            >
                <path
                    d="M32 6L6 18v26l26 14 26-14V18L32 6z"
                    stroke="url(#hgt)"
                    strokeWidth="2"
                    strokeLinejoin="round"
                />
                <path d="M32 6v38M6 18l26 14 26-14" stroke="url(#hgt)" strokeWidth="2" />
                <defs>
                    <linearGradient
                        id="hgt"
                        x1="6"
                        y1="6"
                        x2="58"
                        y2="58"
                        gradientUnits="userSpaceOnUse"
                    >
                        <stop stopColor="#0ACE3C" />
                        <stop offset="1" stopColor="#079ACD" />
                    </linearGradient>
                </defs>
            </svg>
        ),
    },
    {
        id: 'innovacion',
        label: 'Pilar 02',
        number: '02',
        headline: 'Innovación',
        description:
            'Digyto fue fundada con la base de la disrupción e innovación para que cada pequeño, mediano o grande negocio pueda acceder a servicios de alta tecnología que les permitas mantenerse en esta era digital.',
        accent: '#079ACD',
        accentSoft: 'rgba(7,154,205,0.10)',
        accentBorder: 'rgba(7,154,205,0.25)',
        icon: (
            <svg
                viewBox="0 0 64 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-24 h-24"
            >
                <circle cx="32" cy="26" r="16" stroke="url(#hgi)" strokeWidth="2" />
                <path
                    d="M25 42v8a2 2 0 002 2h10a2 2 0 002-2v-8"
                    stroke="url(#hgi)"
                    strokeWidth="2"
                    strokeLinejoin="round"
                />
                <line x1="27" y1="47" x2="37" y2="47" stroke="url(#hgi)" strokeWidth="2" />
                <line
                    x1="32"
                    y1="6"
                    x2="32"
                    y2="2"
                    stroke="url(#hgi)"
                    strokeWidth="2"
                    strokeLinecap="round"
                />
                <line
                    x1="15"
                    y1="12"
                    x2="12"
                    y2="9"
                    stroke="url(#hgi)"
                    strokeWidth="2"
                    strokeLinecap="round"
                />
                <line
                    x1="49"
                    y1="12"
                    x2="52"
                    y2="9"
                    stroke="url(#hgi)"
                    strokeWidth="2"
                    strokeLinecap="round"
                />
                <defs>
                    <linearGradient
                        id="hgi"
                        x1="6"
                        y1="6"
                        x2="58"
                        y2="58"
                        gradientUnits="userSpaceOnUse"
                    >
                        <stop stopColor="#0ACE3C" />
                        <stop offset="1" stopColor="#079ACD" />
                    </linearGradient>
                </defs>
            </svg>
        ),
    },
    {
        id: 'conocimiento',
        label: 'Pilar 03',
        number: '03',
        headline: 'Conocimiento',
        description:
            'Te escuchamos, entendemos y proponemos la mejor estrategia para tu negocio con un enfoque de ganar – ganar.\nNuestro equipo cuenta con mas de 15 años en TI para diferentes industrias.',
        accent: '#0ACE9E',
        accentSoft: 'rgba(10,206,158,0.10)',
        accentBorder: 'rgba(10,206,158,0.25)',
        icon: (
            <svg
                viewBox="0 0 64 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-24 h-24"
            >
                <path
                    d="M8 14h48v36a2 2 0 01-2 2H10a2 2 0 01-2-2V14z"
                    stroke="url(#hgc)"
                    strokeWidth="2"
                />
                <path
                    d="M8 14l24-8 24 8"
                    stroke="url(#hgc)"
                    strokeWidth="2"
                    strokeLinejoin="round"
                />
                <path
                    d="M24 32h16M24 40h10"
                    stroke="url(#hgc)"
                    strokeWidth="2"
                    strokeLinecap="round"
                />
                <circle cx="32" cy="26" r="5" stroke="url(#hgc)" strokeWidth="2" />
                <defs>
                    <linearGradient
                        id="hgc"
                        x1="6"
                        y1="6"
                        x2="58"
                        y2="58"
                        gradientUnits="userSpaceOnUse"
                    >
                        <stop stopColor="#0ACE3C" />
                        <stop offset="1" stopColor="#079ACD" />
                    </linearGradient>
                </defs>
            </svg>
        ),
    },
]

export default function PilaresSection() {
    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            const panels = gsap.utils.toArray<HTMLElement>('.pilar-panel')

            // ── Main horizontal scroll tween
            const scrollTween = gsap.to(panels, {
                xPercent: -100 * (panels.length - 1),
                ease: 'none',
                scrollTrigger: {
                    trigger: containerRef.current,
                    pin: true,
                    scrub: 0.5,
                    end: () => '+=' + (panels.length - 1) * window.innerWidth,
                },
            })

            // ── Animaciones por panel
            panels.forEach((panel) => {
                // Contenido entra al aparecer el panel
                const animEls = panel.querySelectorAll('.anim-in')
                gsap.fromTo(
                    animEls,
                    { opacity: 0, y: 50 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 1,
                        stagger: 0.13,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: panel,
                            containerAnimation: scrollTween,
                            start: 'left 65%',
                            toggleActions: 'play none none reset',
                        },
                    },
                )

                // Número decorativo hace parallax horizontal dentro del panel
                const bigNum = panel.querySelector<HTMLElement>('.big-num')
                if (bigNum) {
                    gsap.fromTo(
                        bigNum,
                        { x: -80 },
                        {
                            x: 80,
                            ease: 'none',
                            scrollTrigger: {
                                trigger: panel,
                                containerAnimation: scrollTween,
                                start: 'left right',
                                end: 'right left',
                                scrub: true,
                            },
                        },
                    )
                }

                // Ícono central: entra con scale
                const iconEl = panel.querySelector<HTMLElement>('.panel-icon')
                if (iconEl) {
                    gsap.fromTo(
                        iconEl,
                        { scale: 0.5, opacity: 0, rotation: -15 },
                        {
                            scale: 1,
                            opacity: 1,
                            rotation: 0,
                            duration: 1.2,
                            ease: 'back.out(1.6)',
                            scrollTrigger: {
                                trigger: panel,
                                containerAnimation: scrollTween,
                                start: 'left 55%',
                                toggleActions: 'play none none reset',
                            },
                        },
                    )
                }

                // Anillos rotativos
                const rings = panel.querySelectorAll<HTMLElement>('.ring-cw')
                rings.forEach((r, i) => {
                    gsap.to(r, { rotation: 360, duration: 20 + i * 5, ease: 'none', repeat: -1 })
                })
                const ringsccw = panel.querySelectorAll<HTMLElement>('.ring-ccw')
                ringsccw.forEach((r, i) => {
                    gsap.to(r, { rotation: -360, duration: 25 + i * 5, ease: 'none', repeat: -1 })
                })

                // Línea decorativa izquierda se dibuja
                const dLine = panel.querySelector<HTMLElement>('.deco-line-h')
                if (dLine) {
                    gsap.fromTo(
                        dLine,
                        { scaleX: 0 },
                        {
                            scaleX: 1,
                            duration: 0.8,
                            ease: 'expo.out',
                            scrollTrigger: {
                                trigger: panel,
                                containerAnimation: scrollTween,
                                start: 'left 60%',
                                toggleActions: 'play none none reset',
                            },
                        },
                    )
                }
            })

            // ── Progress dots
            ScrollTrigger.create({
                trigger: containerRef.current,
                start: 'top top',
                end: () => '+=' + (panels.length - 1) * window.innerWidth,
                scrub: true,
                onUpdate(self) {
                    const idx = Math.round(self.progress * (panels.length - 1))
                    document.querySelectorAll('.progress-dot').forEach((dot, i) => {
                        dot.classList.toggle('active', i === idx)
                    })
                },
            })
        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        <div className="overflow-hidden bg-transparent">
            <div className="max-w-5xl mx-auto px-6 md:px-10 lg:px-16 py-10 text-center">
                <p className="uppercase font-extrabold font-nunito text-base md:text-xl tracking-[0.5em] bg-linear-to-r from-[#0ACE9E] to-[#079ACD] bg-clip-text text-transparent">
                    Experiencia Digyto
                </p>
                <h2 className="text-4xl md:text-5xl font-extrabold font-nunito text-slate-800 dark:text-zinc-100 leading-tight mt-3">
                    No compres programas,
                    <span
                        className="block bg-clip-text text-transparent"
                        style={{
                            backgroundImage: 'linear-gradient(135deg, #0ACE3C 0%, #079ACD 100%)',
                        }}
                    >
                        invierte en tecnología innovadora
                    </span>
                    siempre pensando en tus clientes
                </h2>
            </div>

            <div ref={containerRef} className="overflow-hidden">
                {/* Panels row */}
                <div className="flex">
                    {PILARES.map((pilar, idx) => (
                        <div
                            key={pilar.id}
                            className="pilar-panel w-screen h-screen flex-shrink-0 relative flex items-center overflow-hidden bg-transparent"
                        >
                            {/* Ambient glow */}
                            <div
                                className="absolute inset-0 pointer-events-none"
                                style={{
                                    background: `radial-gradient(ellipse at ${idx === 0 ? '80%' : idx === 1 ? '50%' : '20%'} 50%, ${pilar.accentSoft} 0%, transparent 65%)`,
                                }}
                            />

                            {/* Big decorative number - parallax */}
                            <span
                                className="big-num absolute select-none font-black font-nunito leading-none pointer-events-none"
                                style={{
                                    fontSize: 'clamp(12rem, 30vw, 28rem)',
                                    color: pilar.accent,
                                    opacity: 0.04,
                                    right: '-5%',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                }}
                            >
                                {pilar.number}
                            </span>

                            {/* ── LEFT: Content */}
                            <div className="relative z-10 w-full lg:w-1/2 px-10 md:px-20 flex flex-col gap-6">
                                {/* Step badge */}
                                <div className="anim-in inline-flex items-center gap-3 self-start">
                                    <span
                                        className="text-xl font-black uppercase tracking-[0.45em]"
                                        style={{ color: pilar.accent }}
                                    >
                                        {pilar.label}
                                    </span>
                                </div>

                                {/* Decorative line */}
                                <div
                                    className="deco-line-h h-[3px] w-20 rounded-full origin-left"
                                    style={{
                                        background: `linear-gradient(to right, ${pilar.accent}, #079ACD)`,
                                    }}
                                />

                                {/* Headline */}
                                <h2
                                    className="anim-in font-nunito font-black leading-[1.05] text-slate-800 dark:text-zinc-100"
                                    style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
                                >
                                    {pilar.headline}
                                </h2>

                                {/* Description */}
                                <p className="anim-in text-lg md:text-xl text-slate-600 dark:text-zinc-400 leading-relaxed max-w-lg whitespace-pre-line">
                                    {pilar.description}
                                </p>

                                {/* Scroll hint on first panel */}
                                {idx === 0 && (
                                    <p className="anim-in flex items-center gap-2 text-xs text-zinc-400 uppercase tracking-widest mt-4"></p>
                                )}
                            </div>

                            {/* ── RIGHT: Visual */}
                            <div className="hidden lg:flex w-1/2 h-full items-center justify-center relative">
                                {/* Rings */}
                                <div
                                    className="ring-cw absolute rounded-full border border-dashed"
                                    style={{
                                        width: 380,
                                        height: 380,
                                        borderColor: `${pilar.accent}20`,
                                    }}
                                />
                                <div
                                    className="ring-ccw absolute rounded-full border border-dotted"
                                    style={{
                                        width: 280,
                                        height: 280,
                                        borderColor: `${pilar.accent}30`,
                                    }}
                                />
                                <div
                                    className="ring-cw absolute rounded-full border"
                                    style={{
                                        width: 180,
                                        height: 180,
                                        borderColor: `${pilar.accent}15`,
                                    }}
                                />

                                {/* Icon orb */}
                                <div
                                    className="panel-icon relative flex items-center justify-center rounded-full will-change-transform"
                                    style={{
                                        width: 180,
                                        height: 180,
                                        background: pilar.accentSoft,
                                        border: `1px solid ${pilar.accentBorder}`,
                                        boxShadow: `0 0 80px ${pilar.accentSoft}`,
                                    }}
                                >
                                    <div
                                        className="absolute inset-4 rounded-full blur-2xl opacity-40"
                                        style={{
                                            background: `linear-gradient(135deg, ${pilar.accent}, #079ACD)`,
                                        }}
                                    />
                                    <div className="relative z-10">{pilar.icon}</div>
                                </div>
                            </div>

                            {/* Progress dots */}
                            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 z-20">
                                {PILARES.map((_, i) => (
                                    <span
                                        key={i}
                                        className="progress-dot block rounded-full transition-all duration-300"
                                        style={{
                                            width: i === idx ? 24 : 8,
                                            height: 8,
                                            background:
                                                i === idx ? pilar.accent : 'rgba(255,255,255,0.2)',
                                        }}
                                    />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
