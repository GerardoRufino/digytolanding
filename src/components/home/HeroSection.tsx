'use client'

import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import Link from 'next/link'

const STATS = [
    { end: 10, suffix: '+', label: 'Años' },
    { end: 200, suffix: '+', label: 'Proyectos' },
    { end: 19, suffix: '', label: 'Países' },
]

export default function HeroSection() {
    const containerRef = useRef<HTMLDivElement>(null)
    const textRef = useRef<HTMLDivElement>(null)
    const imageWrapperRef = useRef<HTMLDivElement>(null)
    const revealLayerRef = useRef<HTMLDivElement>(null)
    const rafRef = useRef<number | null>(null)
    const pointerRef = useRef({ x: 0, y: 0 })
    const btn1Ref = useRef<HTMLAnchorElement>(null)
    const btn2Ref = useRef<HTMLAnchorElement>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            // ── Timeline de entrada
            const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

            tl.fromTo(
                '.title-line',
                { y: '110%', opacity: 0 },
                { y: '0%', opacity: 1, duration: 1, stagger: 0.14, ease: 'expo.out' },
                '-=0.3',
            )
                .fromTo(
                    '.deco-line',
                    { scaleX: 0 },
                    { scaleX: 1, duration: 1, ease: 'expo.out' },
                    '-=0.7',
                )
                .fromTo(
                    '.hero-desc',
                    { opacity: 0, y: 30 },
                    { opacity: 1, y: 0, duration: 0.8 },
                    '-=0.5',
                )
                .fromTo(
                    '.hero-btn',
                    { opacity: 0, y: 22, scale: 0.9 },
                    { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.12 },
                    '-=0.4',
                )
                .fromTo(
                    '.hero-stat',
                    { opacity: 0, y: 20 },
                    { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 },
                    '-=0.35',
                )
                .fromTo(
                    imageWrapperRef.current,
                    { opacity: 0, x: 100, clipPath: 'inset(0 100% 0 0)' },
                    {
                        opacity: 1,
                        x: 0,
                        clipPath: 'inset(0 0% 0 0)',
                        duration: 1.4,
                        ease: 'expo.out',
                    },
                    0.2,
                )

            // ── Stats count-up
            STATS.forEach((stat, i) => {
                const el = document.querySelector<HTMLElement>(`.sv-${i}`)
                if (!el) return
                const p = { val: 0 }
                gsap.to(p, {
                    val: stat.end,
                    duration: 2.4,
                    ease: 'power2.out',
                    delay: 1.2 + i * 0.15,
                    onUpdate() {
                        el.textContent = Math.round(p.val) + stat.suffix
                    },
                })
            })
        }, containerRef)

        return () => {
            if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
            ctx.revert()
        }
    }, [])

    // ── Clip-path reveal siguiendo el cursor
    const flushReveal = () => {
        rafRef.current = null
        if (!imageWrapperRef.current || !revealLayerRef.current) return
        const rect = imageWrapperRef.current.getBoundingClientRect()
        const px = pointerRef.current.x - rect.left
        const py = pointerRef.current.y - rect.top
        gsap.to(revealLayerRef.current, {
            clipPath: `circle(18% at ${px}px ${py}px)`,
            duration: 0.35,
            ease: 'power2.out',
            overwrite: 'auto',
        })
    }

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        pointerRef.current = { x: e.clientX, y: e.clientY }
        if (rafRef.current === null) rafRef.current = requestAnimationFrame(flushReveal)
    }

    const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!revealLayerRef.current || !imageWrapperRef.current) return
        const rect = imageWrapperRef.current.getBoundingClientRect()
        const px = e.clientX - rect.left
        const py = e.clientY - rect.top
        gsap.to(revealLayerRef.current, {
            clipPath: `circle(7% at ${px}px ${py}px)`,
            duration: 0.3,
            ease: 'power2.out',
            overwrite: 'auto',
        })
    }

    const handleMouseLeave = () => {
        if (rafRef.current !== null) {
            cancelAnimationFrame(rafRef.current)
            rafRef.current = null
        }
        if (!revealLayerRef.current) return
        gsap.to(revealLayerRef.current, {
            clipPath: 'circle(0% at 50% 50%)',
            duration: 0.6,
            ease: 'power3.out',
            overwrite: 'auto',
        })
    }

    // Magnetic buttons
    const magMove = (
        e: React.MouseEvent<HTMLElement>,
        ref: React.RefObject<HTMLElement | null>,
    ) => {
        if (!ref.current) return
        const r = ref.current.getBoundingClientRect()
        gsap.to(ref.current, {
            x: (e.clientX - r.left - r.width / 2) * 0.32,
            y: (e.clientY - r.top - r.height / 2) * 0.32,
            duration: 0.3,
            ease: 'power2.out',
        })
    }
    const magLeave = (ref: React.RefObject<HTMLElement | null>) => {
        if (!ref.current) return
        gsap.to(ref.current, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' })
    }

    return (
        <section
            ref={containerRef}
            className="relative min-h-screen flex items-center pt-24 pb-12 px-6 lg:px-16 bg-transparent"
        >
            {/* Grid sutil */}
            <svg
                className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.025]"
                aria-hidden
            >
                <defs>
                    <pattern id="hgrid" width="64" height="64" patternUnits="userSpaceOnUse">
                        <path
                            d="M 64 0 L 0 0 0 64"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1"
                        />
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#hgrid)" />
            </svg>

            {/* Grid principal */}
            <div className="relative z-10 w-full max-w-screen-xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[80vh]">
                {/* ══ IZQUIERDA */}
                <div ref={textRef} className="lg:col-span-5 flex flex-col items-start">
                    {/* Título */}
                    <h1 className="font-nunito font-black leading-[0.92] tracking-tight mb-8">
                        <div className="overflow-hidden pb-1">
                            <div className="title-line text-5xl md:text-6xl xl:text-[5.5rem] text-slate-800 dark:text-zinc-100">
                                Transformando
                            </div>
                        </div>
                        <div className="overflow-hidden pb-2">
                            <div
                                className="title-line text-5xl md:text-6xl xl:text-[5.5rem] bg-clip-text text-transparent"
                                style={{
                                    backgroundImage:
                                        'linear-gradient(135deg, #0ACE3C 10%, #079ACD 100%)',
                                }}
                            >
                                negocios
                            </div>
                        </div>
                    </h1>

                    {/* Línea decorativa */}
                    <div
                        className="deco-line h-[3px] w-28 mb-8 rounded-full origin-left"
                        style={{ background: 'linear-gradient(to right, #0ACE3C, #079ACD)' }}
                    />

                    {/* Descripción */}
                    <p className="hero-desc text-lg md:text-xl text-slate-600 dark:text-zinc-400 max-w-md mb-10 leading-relaxed">
                        Amantes de la tecnología desde hace más de{' '}
                        <strong className="text-slate-800 dark:text-zinc-200">10 años</strong>,
                        nuestra misión es revolucionar la forma en que las empresas interactúan con
                        sus clientes mediante tecnologías disruptivas e innovadoras.
                    </p>

                    {/* Botones magnéticos */}
                    <div className="flex flex-wrap gap-4 mb-14">
                        <Link
                            ref={btn1Ref}
                            href="/soluciones"
                            className="hero-btn inline-block px-9 py-4 rounded-2xl font-bold text-white text-sm will-change-transform"
                            style={{
                                background: 'linear-gradient(135deg, #0ACE3C 0%, #079ACD 100%)',
                                boxShadow: '0 14px 40px -8px rgba(10,206,60,0.45)',
                            }}
                            onMouseMove={(e) => magMove(e, btn1Ref)}
                            onMouseLeave={() => magLeave(btn1Ref)}
                        >
                            Descubrir soluciones
                        </Link>
                        <Link
                            ref={btn2Ref}
                            href="/nosotros"
                            className="hero-btn inline-block px-9 py-4 rounded-2xl font-bold text-sm text-slate-800 dark:text-zinc-100 border-2 border-zinc-200 dark:border-zinc-700 will-change-transform hover:border-[#0ACE3C] transition-colors duration-300"
                            onMouseMove={(e) => magMove(e, btn2Ref)}
                            onMouseLeave={() => magLeave(btn2Ref)}
                        >
                            Conocer el plan
                        </Link>
                    </div>

                    {/* Stats */}
                    <div className="flex items-center gap-10">
                        {STATS.map((stat, i) => (
                            <div key={stat.label} className="hero-stat">
                                <p
                                    className="text-3xl font-black font-nunito bg-clip-text text-transparent"
                                    style={{
                                        backgroundImage:
                                            'linear-gradient(135deg, #0ACE3C, #079ACD)',
                                    }}
                                >
                                    <span className={`sv-${i}`}>0</span>
                                </p>
                                <p className="text-xs text-slate-500 dark:text-zinc-500 uppercase tracking-widest font-semibold mt-0.5">
                                    {stat.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ══ DERECHA: Imagen con reveal */}
                <div className="lg:col-span-7 relative flex items-center justify-center h-[50vh] lg:h-[85vh]">
                    <div
                        ref={imageWrapperRef}
                        className="relative w-full h-full overflow-hidden rounded-3xl"
                        style={{ cursor: 'crosshair' }}
                        onMouseMove={handleMouseMove}
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                    >
                        {/* Glow ambiental */}
                        <div
                            className="absolute inset-0 pointer-events-none rounded-3xl"
                            style={{
                                background:
                                    'radial-gradient(ellipse at 50% 50%, rgba(10,206,60,0.05) 0%, transparent 70%)',
                            }}
                        />

                        {/* Imagen base */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src="/logos/digytovert.png"
                            alt="Digyto"
                            className="absolute inset-0 m-auto w-[80%] h-[80%] object-contain select-none"
                            draggable={false}
                        />

                        {/* Capa revelada */}
                        <div
                            ref={revealLayerRef}
                            className="absolute inset-0 w-full h-full z-10 pointer-events-none"
                            style={{
                                clipPath: 'circle(0% at 50% 50%)',
                                background:
                                    'linear-gradient(135deg, rgba(7,154,205,0.12) 0%, rgba(10,206,60,0.08) 100%)',
                            }}
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src="/logos/digytoblue.webp"
                                alt="Digyto blanco"
                                className="absolute inset-0 m-auto w-[80%] h-[80%] object-contain will-change-transform select-none"
                                style={{ filter: 'drop-shadow(0 0 48px rgba(7,154,205,0.5))' }}
                                draggable={false}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
