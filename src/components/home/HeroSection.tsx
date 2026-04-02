'use client'

import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import Link from 'next/link'

const STATS = [
    { end: 10, suffix: '+', label: 'Años' },
    { end: 100, suffix: '+', label: 'Proyectos' },
    { end: 19, suffix: '', label: 'Países' },
]

export default function HeroSection() {
    const containerRef = useRef<HTMLDivElement>(null)
    const textRef = useRef<HTMLDivElement>(null)
    const imageWrapperRef = useRef<HTMLDivElement>(null)
    const btn1Ref = useRef<HTMLAnchorElement>(null)
    const btn2Ref = useRef<HTMLAnchorElement>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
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
                    '.hero-logo',
                    { opacity: 0, scale: 0.8, rotation: -5 },
                    {
                        opacity: 1,
                        scale: 1,
                        rotation: 0,
                        duration: 1.2,
                        ease: 'back.out(1.7, 0.3)',
                    },
                    '-=0.8',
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

            const scrambleElements = [
                {
                    el: containerRef.current?.querySelector('.scramble-text-1') as HTMLElement,
                    words: [
                        'Transformando',
                        'Evolucionando',
                        'Impulsando',
                        'Optimizando',
                        'Escalando',
                    ],
                },
                {
                    el: containerRef.current?.querySelector('.scramble-text-2') as HTMLElement,
                    words: ['negocios', 'procesos', 'el futuro', 'resultados', 'sistemas'],
                },
            ]
            let curIndex = 0
            const charSet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'

            gsap.delayedCall(3.5, () => {
                setInterval(() => {
                    curIndex = (curIndex + 1) % scrambleElements[0].words.length

                    scrambleElements.forEach((item, idx) => {
                        if (!item.el) return
                        const newText = item.words[curIndex]
                        const oldText = item.el.innerText
                        const maxLength = Math.max(oldText.length, newText.length)

                        const obj = { p: 0 }
                        gsap.to(obj, {
                            p: 1,
                            duration: 2.2,
                            delay: idx * 2.3,
                            ease: 'power2.inOut',
                            onUpdate: () => {
                                let str = ''
                                // Hacemos que el "parpadeo" de las letras aleatorias sea sustancialmente más lento
                                const slowTick = Math.floor(Date.now() / 160)

                                for (let i = 0; i < maxLength; i++) {
                                    const resolveRatio = (i / maxLength) * 0.7 + 0.3
                                    if (obj.p >= resolveRatio) {
                                        str += newText[i] || ''
                                    } else if (obj.p < 0.1) {
                                        str += oldText[i] || ''
                                    } else {
                                        // Genera un caracter falso ("scramble") pero con un ritmo de actualización más lento para que no tiemble tan agresivamente
                                        str += charSet[(slowTick * (i * 3 + 7)) % charSet.length]
                                    }
                                }
                                item.el.innerText = str
                            },
                        })
                    })
                }, 6500)
            })

            STATS.forEach((stat, i) => {
                const el = containerRef.current?.querySelector<HTMLElement>(`.sv-${i}`)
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
            ctx.revert()
        }
    }, [])

    // diseño de botones magneticos
    const btnRectsRef = useRef<WeakMap<HTMLElement, DOMRect>>(new WeakMap())

    const magEnter = (ref: React.RefObject<HTMLElement | null>) => {
        if (ref.current) {
            btnRectsRef.current.set(ref.current, ref.current.getBoundingClientRect())
        }
    }

    const magMove = (
        e: React.MouseEvent<HTMLElement>,
        ref: React.RefObject<HTMLElement | null>,
    ) => {
        if (!ref.current) return
        const r = btnRectsRef.current.get(ref.current) || ref.current.getBoundingClientRect()
        gsap.to(ref.current, {
            x: (e.clientX - r.left - r.width / 2) * 0.32,
            y: (e.clientY - r.top - r.height / 2) * 0.32,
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

            {/* Layout 3 partes: Superior-Izquierda, Centro, Inferior-Derecha */}
            <div className="relative z-10 w-full max-w-screen-2xl mx-auto flex flex-col lg:flex-col justify-between min-h-[85vh] py-12 lg:pt-16 lg:pb-8">
                {/* Logo posicionado a la altura del título */}
                <div className="hero-logo absolute top-12 lg:top-16 right-0 z-50 pointer-events-none hidden md:block">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src="/logos/digytovert.png"
                        alt="Digyto Logo"
                        className="h-20 md:h-28 lg:h-32 w-auto object-contain select-none opacity-90"
                        draggable={false}
                    />
                </div>

                {/* ══ SUPERIOR IZQUIERDA: Título y Stats */}
                <div ref={textRef} className="w-full flex justify-start z-20">
                    <div className="flex flex-col items-start max-w-xl lg:max-w-2xl">
                        {/* Título */}
                        <h1 className="font-nunito font-black leading-[0.92] tracking-tight mb-8">
                            <div className="overflow-hidden pb-1 max-w-[100vw]">
                                <div className="scramble-text-1 title-line text-5xl md:text-6xl xl:text-[6.5rem] tracking-tighter text-slate-800 dark:text-zinc-100 whitespace-nowrap">
                                    Transformando
                                </div>
                            </div>
                            <div className="overflow-hidden pb-2 max-w-[100vw]">
                                <div
                                    className="scramble-text-2 title-line text-5xl md:text-6xl xl:text-[6.5rem] tracking-tighter bg-clip-text text-transparent whitespace-nowrap"
                                    style={{
                                        backgroundImage:
                                            'linear-gradient(135deg, #0ACE3C 10%, #079ACD 100%)',
                                    }}
                                >
                                    negocios
                                </div>
                            </div>
                        </h1>

                        {/* Stats */}
                        <div className="flex items-center gap-10">
                            {STATS.map((stat, i) => (
                                <div
                                    key={stat.label}
                                    className="hero-stat flex flex-col items-start"
                                >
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
                </div>

                {/* ══ CENTRO: Imagen */}
                {/* Posicionado de forma absoluta para centrarse y ubicarse abajo en lg */}
                <div className="lg:absolute lg:inset-0 lg:flex lg:items-end lg:justify-center z-10 my-16 lg:my-0 lg:-translate-x-12 xl:-translate-x-20 pointer-events-none">
                    <div className="pointer-events-auto relative flex items-end justify-center w-full max-w-sm md:max-w-md lg:max-w-xl mx-auto group z-50">
                        <div
                            ref={imageWrapperRef}
                            className="relative w-full h-[400px] lg:h-[600px] overflow-hidden rounded-3xl"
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
                                src="/logos/logoDigyto.png"
                                alt="Digyto"
                                className="absolute inset-0 m-auto w-[80%] h-[80%] object-contain select-none"
                                draggable={false}
                            />
                        </div>
                    </div>
                </div>

                {/* ══ INFERIOR DERECHA: Descripción y Botones */}
                <div className="w-full flex justify-end z-20">
                    <div className="flex flex-col items-end max-w-md lg:max-w-lg text-right">
                        {/* Línea decorativa */}
                        <div
                            className="deco-line h-[3px] w-28 mb-8 rounded-full origin-right"
                            style={{ background: 'linear-gradient(to right, #0ACE3C, #079ACD)' }}
                        />

                        {/* Descripción */}
                        <p className="hero-desc text-lg md:text-xl text-slate-600 dark:text-zinc-400 mb-10 leading-relaxed inline-block">
                            Amantes de la tecnología desde hace más de{' '}
                            <strong className="text-slate-800 dark:text-zinc-200">10 años</strong>,
                            nuestra misión es revolucionar la forma en que las empresas interactúan
                            con sus clientes mediante tecnologías disruptivas e innovadoras.
                        </p>

                        {/* Botones magnéticos */}
                        <div className="flex flex-wrap justify-end gap-4">
                            <Link
                                ref={btn1Ref}
                                href="/soluciones"
                                className="hero-btn inline-block px-9 py-4 rounded-2xl font-bold text-white text-sm will-change-transform"
                                style={{
                                    background: 'linear-gradient(135deg, #0ACE3C 0%, #079ACD 100%)',
                                    boxShadow: '0 14px 40px -8px rgba(10,206,60,0.45)',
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
                                className="hero-btn inline-block px-9 py-4 rounded-2xl font-bold text-sm text-slate-800 dark:text-zinc-100 border-2 border-zinc-200 dark:border-zinc-700 will-change-transform hover:border-[#0ACE3C] transition-colors duration-300"
                                onMouseEnter={() => magEnter(btn2Ref)}
                                onMouseMove={(e) => magMove(e, btn2Ref)}
                                onMouseLeave={() => magLeave(btn2Ref)}
                            >
                                Conocer el plan
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
