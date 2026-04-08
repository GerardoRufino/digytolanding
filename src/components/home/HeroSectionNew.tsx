'use client'

import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import Link from 'next/link'

const STATS = [
    { end: 10, suffix: '+', label: 'Años' },
    { end: 100, suffix: '+', label: 'Proyectos' },
    { end: 19, suffix: '', label: 'Países' },
]

export default function HeroSectionNew() {
    const containerRef = useRef<HTMLDivElement>(null)
    const btn1Ref = useRef<HTMLAnchorElement>(null)
    const btn2Ref = useRef<HTMLAnchorElement>(null)
    const btnRectsRef = useRef<WeakMap<HTMLElement, DOMRect>>(new WeakMap())

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

            tl.fromTo('.hn-eyebrow', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 })
                .fromTo(
                    '.hn-title-line',
                    { y: '110%', opacity: 0 },
                    { y: '0%', opacity: 1, duration: 1, stagger: 0.12, ease: 'expo.out' },
                    '-=0.3',
                )
                .fromTo(
                    '.hn-deco',
                    { scaleX: 0 },
                    { scaleX: 1, duration: 0.9, ease: 'expo.out' },
                    '-=0.6',
                )
                .fromTo(
                    '.hn-subtitle',
                    { opacity: 0, y: 24 },
                    { opacity: 1, y: 0, duration: 0.8 },
                    '-=0.5',
                )
                .fromTo(
                    '.hn-btn',
                    { opacity: 0, y: 18, scale: 0.93 },
                    { opacity: 1, y: 0, scale: 1, duration: 0.55, stagger: 0.1 },
                    '-=0.4',
                )
                .fromTo(
                    '.hn-stat',
                    { opacity: 0, y: 16 },
                    { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 },
                    '-=0.3',
                )
                .fromTo(
                    '.hn-visual',
                    { opacity: 0, x: 60 },
                    { opacity: 1, x: 0, duration: 1.2, ease: 'expo.out' },
                    0.3,
                )

            STATS.forEach((stat, i) => {
                const el = containerRef.current?.querySelector<HTMLElement>(`.hnv-${i}`)
                if (!el) return
                const p = { val: 0 }
                gsap.to(p, {
                    val: stat.end,
                    duration: 2.2,
                    ease: 'power2.out',
                    delay: 1 + i * 0.15,
                    onUpdate() {
                        el.textContent = Math.round(p.val) + stat.suffix
                    },
                })
            })
        }, containerRef)

        return () => ctx.revert()
    }, [])

    const magEnter = (ref: React.RefObject<HTMLElement | null>) => {
        if (ref.current) btnRectsRef.current.set(ref.current, ref.current.getBoundingClientRect())
    }
    const magMove = (
        e: React.MouseEvent<HTMLElement>,
        ref: React.RefObject<HTMLElement | null>,
    ) => {
        if (!ref.current) return
        const r = btnRectsRef.current.get(ref.current) || ref.current.getBoundingClientRect()
        gsap.to(ref.current, {
            x: (e.clientX - r.left - r.width / 2) * 0.3,
            y: (e.clientY - r.top - r.height / 2) * 0.3,
            duration: 0.3,
            ease: 'power2.out',
        })
    }
    const magLeave = (ref: React.RefObject<HTMLElement | null>) => {
        if (!ref.current) return
        btnRectsRef.current.delete(ref.current)
        gsap.to(ref.current, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' })
    }

    return (
        <div
            ref={containerRef}
            className="relative min-h-[100dvh] flex items-center pt-28 pb-20 px-4 sm:px-8 lg:px-16 overflow-hidden"
        >
            {/* Grid sutil */}
            <svg
                className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.025]"
                aria-hidden
            >
                <defs>
                    <pattern id="hn-grid" width="64" height="64" patternUnits="userSpaceOnUse">
                        <path
                            d="M 64 0 L 0 0 0 64"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1"
                        />
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#hn-grid)" />
            </svg>

            <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                {/* ══ COLUMNA IZQUIERDA (55-60%) */}
                <div className="flex-[1.1] flex flex-col items-start text-left">
                    {/* Eyebrow */}
                    <p className="hn-eyebrow uppercase font-extrabold font-nunito text-sm tracking-[0.45em] bg-gradient-to-r from-[#0ACE9E] to-[#079ACD] bg-clip-text text-transparent mb-5">
                        Transformación Digital Empresarial
                    </p>

                    {/* H1 — 72-80px desktop, line-height 1.1 */}
                    <h1 className="font-nunito font-black tracking-tight mb-6">
                        <div className="overflow-hidden pb-1">
                            <div className="hn-title-line text-[2.8rem] sm:text-[3.5rem] lg:text-[4.75rem] xl:text-[5rem] leading-[1.1] text-[#0D1B3E] dark:text-zinc-100">
                                Conecta, atiende
                            </div>
                        </div>
                        <div className="overflow-hidden pb-1">
                            <div className="hn-title-line text-[2.8rem] sm:text-[3.5rem] lg:text-[4.75rem] xl:text-[5rem] leading-[1.1] text-[#0D1B3E] dark:text-zinc-100">
                                y vende a
                            </div>
                        </div>
                        <div className="overflow-hidden pb-2">
                            <div
                                className="hn-title-line text-[2.8rem] sm:text-[3.5rem] lg:text-[4.75rem] xl:text-[5rem] leading-[1.1] bg-clip-text text-transparent"
                                style={{
                                    backgroundImage:
                                        'linear-gradient(135deg, #0ACE3C 10%, #079ACD 100%)',
                                }}
                            >
                                escala global.
                            </div>
                        </div>
                    </h1>

                    {/* Línea decorativa */}
                    <div
                        className="hn-deco h-[3px] w-20 mb-7 rounded-full origin-left"
                        style={{ background: 'linear-gradient(to right, #0ACE3C, #079ACD)' }}
                    />

                    {/* Subtítulo — 18-20px, #4b5563, line-height 1.6 */}
                    <p className="hn-subtitle text-lg lg:text-xl text-[#4b5563] dark:text-zinc-400 leading-[1.6] mb-10 max-w-xl">
                        Revoluciona la forma en que interactúas con tus clientes y manejas tus
                        finanzas. Desde plataformas omnicanales con IA hasta la integración de tu
                        Core Bancario, desarrollamos la tecnología que impulsa tu crecimiento.
                    </p>

                    {/* Botones */}
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto mb-12">
                        <Link
                            ref={btn1Ref}
                            href="/soluciones"
                            className="hn-btn w-full sm:w-auto inline-flex justify-center items-center px-8 py-4 rounded-xl font-bold text-white text-sm will-change-transform"
                            style={{
                                background: 'linear-gradient(135deg, #0ACE3C 0%, #079ACD 100%)',
                                boxShadow: '0 12px 35px -8px rgba(10,206,60,0.45)',
                            }}
                            onMouseEnter={() => magEnter(btn1Ref)}
                            onMouseMove={(e) => magMove(e, btn1Ref)}
                            onMouseLeave={() => magLeave(btn1Ref)}
                        >
                            Descubrir soluciones
                        </Link>
                        <Link
                            ref={btn2Ref}
                            href="/nosotros"
                            className="hn-btn w-full sm:w-auto inline-flex justify-center items-center px-8 py-4 rounded-xl font-bold text-sm text-[#0D1B3E] dark:text-zinc-100 border-2 border-zinc-200 dark:border-zinc-700 will-change-transform hover:border-[#0ACE3C] transition-colors duration-300"
                            onMouseEnter={() => magEnter(btn2Ref)}
                            onMouseMove={(e) => magMove(e, btn2Ref)}
                            onMouseLeave={() => magLeave(btn2Ref)}
                        >
                            Conocer el equipo
                        </Link>
                    </div>

                    {/* Stats */}
                    <div className="flex items-center gap-10">
                        {STATS.map((stat, i) => (
                            <div key={stat.label} className="hn-stat flex flex-col items-start">
                                <p
                                    className="text-3xl font-black font-nunito bg-clip-text text-transparent"
                                    style={{
                                        backgroundImage:
                                            'linear-gradient(135deg, #0ACE3C, #079ACD)',
                                    }}
                                >
                                    <span className={`hnv-${i}`}>0</span>
                                </p>
                                <p className="text-xs text-slate-500 dark:text-zinc-500 uppercase tracking-widest font-semibold mt-1">
                                    {stat.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ══ COLUMNA DERECHA (~45%) */}
                <div className="hn-visual flex-1 flex items-center justify-center w-full">
                    <div
                        className="relative w-full max-w-md lg:max-w-full h-[380px] lg:h-[560px] rounded-3xl overflow-hidden"
                        style={{
                            maskImage: 'linear-gradient(to bottom, black 65%, transparent 100%)',
                            WebkitMaskImage:
                                'linear-gradient(to bottom, black 65%, transparent 100%)',
                        }}
                    >
                        {/* Glow */}
                        <div
                            className="absolute inset-0 pointer-events-none"
                            style={{
                                background:
                                    'radial-gradient(ellipse at 50% 40%, rgba(10,206,60,0.08) 0%, transparent 70%)',
                            }}
                        />
                        <img
                            src="/logos/logoDigyto.png"
                            alt="Digyto"
                            className="absolute inset-0 m-auto max-w-[70%] max-h-[70%] object-contain"
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}
