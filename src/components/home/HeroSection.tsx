'use client'

import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import Link from 'next/link'

const STATS = [
    { end: 10, suffix: '+', label: 'Años' },
    { end: 100, suffix: '+', label: 'Proyectos' },
    { end: 19, suffix: '', label: 'Países' },
]

const HERO_SLIDES = [
    {
        image: '/logos/logoDigyto.png',
        desc: (
            <>
                Amantes de la tecnología desde hace más de{' '}
                <strong className="text-slate-800 dark:text-zinc-200">10 años</strong>, nuestra
                misión es revolucionar la forma en que las empresas interactúan con sus clientes
                mediante tecnologías disruptivas e innovadoras.
            </>
        ),
    },
    {
        image: '/pilares/persona5.png',
        desc: (
            <>
                Impulsamos estrategias de negocio a través de soluciones tecnológicas modernas y a
                la medida de tu industria, generando resultados tangibles y comprobables.
            </>
        ),
    },
    {
        image: '/pilares/persona1.png',
        desc: (
            <>
                Más de 100 proyectos exitosos nos respaldan. Llevamos a nuestros clientes al
                siguiente nivel de madurez digital con herramientas de clase mundial y asesoría
                experta.
            </>
        ),
    },
    {
        image: '/pilares/persona2.png',
        desc: (
            <>
                Presencia en 19 países, entregando valor constante, escalabilidad y seguridad en
                cada implementación para transformar el futuro de tu empresa y el de tus clientes.
            </>
        ),
    },
]

export default function HeroSection() {
    const containerRef = useRef<HTMLDivElement>(null)
    const textRef = useRef<HTMLDivElement>(null)
    const imageWrapperRef = useRef<HTMLDivElement>(null)
    const btn1Ref = useRef<HTMLAnchorElement>(null)
    const btn2Ref = useRef<HTMLAnchorElement>(null)

    const [imgIndex, setImgIndex] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setImgIndex((prev) => (prev + 1) % HERO_SLIDES.length)
        }, 4000)
        return () => clearInterval(interval)
    }, [])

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
            className="relative min-h-[100dvh] flex flex-col justify-center pt-28 pb-48 sm:pb-52 lg:pb-48 px-4 sm:px-6 lg:px-16 bg-transparent overflow-hidden"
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
            <div className="relative z-10 w-full max-w-screen-2xl mx-auto flex flex-col lg:flex-col justify-between min-h-max lg:h-[65vh] gap-4 sm:gap-6 lg:gap-0 my-4 lg:mb-12">
                {/* Próxima imagen flotante (Reemplazo del Logo) */}
                <div className="hero-logo absolute top-4 lg:top-16 right-0 z-50 pointer-events-none hidden md:flex items-center justify-end w-32 h-32 lg:w-44 lg:h-44">
                    {HERO_SLIDES.map((slide, i) => (
                        <img
                            key={`next-${slide.image}`}
                            src={slide.image}
                            alt=""
                            className={`absolute max-w-full max-h-full object-contain filter grayscale transition-all duration-1000 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                                i === (imgIndex + 1) % HERO_SLIDES.length
                                    ? 'opacity-80 scale-100 translate-y-0'
                                    : 'opacity-0 scale-50 translate-y-12'
                            }`}
                        />
                    ))}
                </div>

                {/* ══ SUPERIOR IZQUIERDA: Título y Stats */}
                <div ref={textRef} className="w-full flex justify-start z-20">
                    <div className="flex flex-col items-start max-w-full lg:max-w-2xl">
                        {/* Título */}
                        <h1 className="font-nunito font-black leading-[0.92] tracking-tight mb-6 lg:mb-8">
                            <div className="overflow-hidden pb-1 max-w-[100vw]">
                                <div className="scramble-text-1 title-line text-4xl sm:text-5xl md:text-6xl xl:text-[5.5rem] tracking-tighter text-slate-800 dark:text-zinc-100 whitespace-nowrap">
                                    Transformando
                                </div>
                            </div>
                            <div className="overflow-hidden pb-2 max-w-[100vw]">
                                <div
                                    className="scramble-text-2 title-line text-4xl sm:text-5xl md:text-6xl xl:text-[5.5rem] tracking-tighter bg-clip-text text-transparent whitespace-nowrap"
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
                        <div className="flex items-center gap-6 sm:gap-10">
                            {STATS.map((stat, i) => (
                                <div
                                    key={stat.label}
                                    className="hero-stat flex flex-col items-start"
                                >
                                    <p
                                        className="text-2xl sm:text-3xl font-black font-nunito bg-clip-text text-transparent"
                                        style={{
                                            backgroundImage:
                                                'linear-gradient(135deg, #0ACE3C, #079ACD)',
                                        }}
                                    >
                                        <span className={`sv-${i}`}>0</span>
                                    </p>
                                    <p className="text-[10px] sm:text-xs text-slate-500 dark:text-zinc-500 uppercase tracking-widest font-semibold mt-0.5">
                                        {stat.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ══ CENTRO: Imagen */}
                {/* Posicionado de forma absoluta para centrarse y ubicarse en el medio */}
                <div className="lg:absolute lg:inset-0 lg:flex lg:items-center lg:justify-center z-10 lg:my-0 lg:-translate-x-4 xl:-translate-x-8 pointer-events-none">
                    <div className="pointer-events-auto relative flex items-center justify-center w-full max-w-sm md:max-w-md lg:max-w-xl mx-auto group z-50">
                        <div
                            ref={imageWrapperRef}
                            className="relative flex items-center justify-center w-full h-[280px] sm:h-[350px] lg:h-[500px] overflow-hidden rounded-3xl"
                            style={{
                                maskImage:
                                    'linear-gradient(to bottom, black 65%, transparent 100%)',
                                WebkitMaskImage:
                                    'linear-gradient(to bottom, black 65%, transparent 100%)',
                            }}
                        >
                            {/* Glow ambiental */}
                            <div
                                className="absolute inset-0 pointer-events-none rounded-3xl"
                                style={{
                                    background:
                                        'radial-gradient(ellipse at 50% 50%, rgba(10,206,60,0.05) 0%, transparent 70%)',
                                }}
                            />

                            {/* Carrusel de imágenes con transiciones dinámicas */}
                            {HERO_SLIDES.map((slide, i) => {
                                const isActive = i === imgIndex
                                const isPrev =
                                    i === (imgIndex - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                                const isNext = i === (imgIndex + 1) % HERO_SLIDES.length

                                let classes = 'opacity-0 scale-75 blur-md translate-y-24' // default out bounds
                                if (isActive) {
                                    classes =
                                        'opacity-100 scale-100 blur-0 -translate-y-6 sm:-translate-y-8 lg:-translate-y-10'
                                } else if (isPrev) {
                                    classes =
                                        'opacity-0 scale-110 blur-xl -translate-y-32 lg:-translate-y-40'
                                } else if (isNext) {
                                    classes = 'opacity-0 scale-75 blur-md translate-y-24'
                                }

                                return (
                                    <img
                                        key={slide.image}
                                        src={slide.image}
                                        alt="Digyto Showcase"
                                        className={`absolute max-w-[85%] sm:max-w-[80%] max-h-[85%] sm:max-h-[80%] object-contain select-none transition-all duration-[1200ms] ease-[cubic-bezier(0.8,0,0.2,1)] ${classes}`}
                                        draggable={false}
                                        style={{
                                            WebkitBoxReflect:
                                                'below -8px linear-gradient(to bottom, transparent 60%, rgba(255,255,255,0.2) 100%)',
                                        }}
                                    />
                                )
                            })}
                        </div>
                    </div>
                </div>

                {/* ══ INFERIOR DERECHA: Descripción y Botones */}
                <div className="w-full flex justify-start lg:justify-end z-20 -mt-2 lg:mt-0">
                    <div className="flex flex-col items-start lg:items-end max-w-full lg:max-w-lg text-left lg:text-right">
                        {/* Línea decorativa */}
                        <div
                            className="deco-line h-[3px] w-20 lg:w-28 mb-4 lg:mb-8 rounded-full origin-left lg:origin-right"
                            style={{ background: 'linear-gradient(to right, #0ACE3C, #079ACD)' }}
                        />

                        {/* Descripción cambiante dinámica */}
                        <div className="hero-desc relative w-full min-h-[140px] md:min-h-[100px] mb-8 lg:mb-10 text-left lg:text-right">
                            {HERO_SLIDES.map((slide, i) => (
                                <p
                                    key={`desc-${i}`}
                                    className={`text-sm sm:text-base lg:text-lg text-slate-600 dark:text-zinc-400 leading-relaxed inline-block absolute top-0 left-0 w-full transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                                        i === imgIndex
                                            ? 'opacity-100 translate-y-0'
                                            : 'opacity-0 translate-y-4 pointer-events-none'
                                    }`}
                                >
                                    {slide.desc}
                                </p>
                            ))}
                        </div>

                        {/* Botones magnéticos */}
                        <div className="flex flex-col sm:flex-row flex-wrap justify-start lg:justify-end gap-3 sm:gap-4 w-full">
                            <Link
                                ref={btn1Ref}
                                href="/soluciones"
                                className="hero-btn w-full sm:w-auto inline-flex justify-center items-center px-6 lg:px-8 py-3.5 rounded-xl font-bold text-white text-sm will-change-transform"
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
                                className="hero-btn w-full sm:w-auto inline-flex justify-center items-center px-6 lg:px-8 py-3.5 rounded-xl font-bold text-sm text-slate-800 dark:text-zinc-100 border-2 border-zinc-200 dark:border-zinc-700 will-change-transform hover:border-[#0ACE3C] transition-colors duration-300"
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
            {/* Logos de clientes giratorios */}
            <div className="absolute bottom-4 sm:bottom-8 lg:bottom-12 left-0 w-full z-30 pointer-events-auto overflow-hidden pb-4">
                <div className="w-full max-w-screen-2xl mx-auto px-2 sm:px-8 lg:px-12">
                    <div className="grid grid-cols-4 md:grid-cols-8 gap-2 sm:gap-4 lg:gap-6 justify-items-center opacity-70 hover:opacity-100 transition-opacity duration-500">
                        {/* PARES DE LOGOS PARA FLIP 3D */}
                        {[
                            ['adamantine.png', 'ameboutique.png'],
                            ['atc.png', 'banco_azteca.png'],
                            ['banreservas.png', 'bepensa.png'],
                            ['dalton.png', 'elektra.png'],
                            ['genesis.png', 'genesispii.png'],
                            ['italika.png', 'mdy.png'],
                            ['preccs.png', 'pueta_corttez.png'],
                            ['tvazteca.png', 'zero.png'],
                        ].map((par, i) => (
                            <div
                                key={i}
                                className="h-16 w-20 md:h-20 md:w-32 lg:h-24 lg:w-40"
                                style={{ perspective: '1200px' }}
                            >
                                <div
                                    className="relative w-full h-full preserve-3d animate-[flipCube_14s_infinite_cubic-bezier(0.4,0,0.2,1)]"
                                    style={{ animationDelay: `${i * 0.4}s` }}
                                >
                                    {/* Carta Frontal */}
                                    <div className="absolute inset-0 backface-hidden flex items-center justify-center">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img
                                            src={`/img/nosotros/clientes/${par[0]}`}
                                            alt="Cliente"
                                            className="max-h-[95%] max-w-[100%] object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
                                        />
                                    </div>
                                    {/* Carta Trasera */}
                                    <div
                                        className="absolute inset-0 backface-hidden flex items-center justify-center"
                                        style={{ transform: 'rotateX(180deg)' }}
                                    >
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img
                                            src={`/img/nosotros/clientes/${par[1]}`}
                                            alt="Cliente"
                                            className="max-h-[95%] max-w-[100%] object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <style
                    dangerouslySetInnerHTML={{
                        __html: `
                    .preserve-3d { transform-style: preserve-3d; }
                    .backface-hidden { backface-visibility: hidden; }
                    
                    @keyframes flipCube {
                        0%, 20% { transform: rotateX(0deg); }
                        30%, 70% { transform: rotateX(180deg); }
                        80%, 100% { transform: rotateX(360deg); }
                    }
                `,
                    }}
                />
            </div>
        </section>
    )
}
