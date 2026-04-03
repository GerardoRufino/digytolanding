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
        image: '/pilares/botia.png',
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
        image: '/pilares/persona2.png',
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
        image: '/pilares/persona3.png',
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
                            <div
                                className={`hidden lg:flex w-1/2 h-full items-end relative ${
                                    idx === 0
                                        ? 'justify-end translate-x-0 pr-0'
                                        : 'justify-start -translate-x-12 xl:-translate-x-20'
                                }`}
                            >
                                <div
                                    className={`panel-icon origin-bottom relative flex items-end max-w-none h-[95vh] will-change-transform ${
                                        idx === 0
                                            ? 'justify-end w-[100%] xl:translate-x-8'
                                            : 'justify-start w-[120%]'
                                    }`}
                                >
                                    {/* Ambient glow effect for the image */}
                                    <div
                                        className="absolute inset-10 rounded-full blur-3xl opacity-30"
                                        style={{
                                            background: `linear-gradient(135deg, ${pilar.accent}, #079ACD)`,
                                        }}
                                    />

                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={pilar.image}
                                        alt={pilar.headline}
                                        className={`relative z-10 w-full h-full object-contain filter drop-shadow-2xl ${
                                            idx === 0 ? 'object-right-bottom' : 'object-left-bottom'
                                        }`}
                                    />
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
