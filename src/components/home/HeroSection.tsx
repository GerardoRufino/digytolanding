'use client'

import React, { useEffect, useRef, useState, useCallback } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Link from 'next/link'

gsap.registerPlugin(ScrollTrigger)

// Datos de SLIDES

const SLIDES = [
    {
        image: '/logos/logo.png',
        title1: 'Transformando',
        title2: 'negocios',
        desc: 'Amantes de la tecnología desde hace más de 10 años. Nuestra misión es revolucionar la forma en que las empresas interactúan con sus clientes mediante tecnologías disruptivas.',
    },
    {
        image: '/pilares/persona2.png',
        title1: 'Impulsando',
        title2: 'resultados',
        desc: 'Impulsamos estrategias de negocio a través de soluciones tecnológicas modernas y a la medida de tu industria, generando resultados tangibles y comprobables.',
    },
    {
        image: '/soluciones/digybotia.png',
        title1: 'Revolucionando',
        title2: 'Inteligencia',
        desc: 'Conoce a Digybot. Nuestra IA propietaria, diseñada meticulosamente para integrarse en el corazón de tus operaciones y elevar la eficiencia automatizando tus tareas digitales.',
    },
    {
        image: '/pilares/persona5.png',
        title1: 'Escalando',
        title2: 'el futuro',
        desc: 'Presencia en 19 países, entregando valor constante, escalabilidad y seguridad en cada implementación para transformar el futuro de tu empresa.',
    },
]

// Subtítulos por slide
const SLIDE_SUBTITLES = [
    'Transformación Digital',
    'Estrategia de Estrategia',
    'Soluciones Especiales IA',
    'Presencia Global',
]

// Logos i
const ALL_LOGOS = [
    'bepensa.png',
    'italika.png',
    'tvazteca.png',
    'elektra.png',
    'banco_azteca.png',
    'genesis.png',
    'adamantine.png',
    'preccs.png',
    'banreservas.png',
    'dalton.png',
    'mdy.png',
    'zero.png',
]

const CHAR_SET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'

export default function HeroSection() {
    const containerRef = useRef<HTMLDivElement>(null)
    const title1Ref = useRef<HTMLDivElement>(null)
    const title2Ref = useRef<HTMLDivElement>(null)
    const descRefs = useRef<(HTMLDivElement | null)[]>([])
    const imgRefs = useRef<(HTMLImageElement | null)[]>([])

    const currentRef = useRef(0)
    const isAnimatingRef = useRef(false)

    const slideTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)
    const logoTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)
    const scrambleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
    const scrambleIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

    const [activeSlide, setActiveSlide] = useState(0)
    // 3 posiciones de logo independientes — cada una tiene su propio índice
    const [logoIndices, setLogoIndices] = useState([0, 1, 2])
    const [flipping, setFlipping] = useState<boolean[]>([false, false, false])

    // ── Scramble para cambio de título ───────────────────────────────────────
    const scrambleEl = useCallback((el: HTMLDivElement | null, newText: string) => {
        if (!el) return
        const oldText = el.innerText
        const maxLen = Math.max(oldText.length, newText.length)
        const proxy = { p: 0 }
        gsap.to(proxy, {
            p: 1,
            duration: 0.85,
            ease: 'power2.inOut',
            overwrite: 'auto',
            onUpdate: () => {
                let str = ''
                const tick = Math.floor(Date.now() / 120)
                for (let i = 0; i < maxLen; i++) {
                    const resolve = (i / maxLen) * 0.65 + 0.35
                    if (proxy.p >= resolve) str += newText[i] || ''
                    else if (proxy.p < 0.08) str += oldText[i] || ''
                    else str += CHAR_SET[(tick * (i * 3 + 7)) % CHAR_SET.length]
                }
                el.innerText = str
            },
        })
    }, [])

    const goToSlide = useCallback(
        (next: number, direction: 1 | -1 = 1) => {
            if (isAnimatingRef.current) return
            const prev = currentRef.current
            if (prev === next) return

            isAnimatingRef.current = true

            const prevImg = imgRefs.current[prev]
            const nextImg = imgRefs.current[next]

            if (prevImg)
                gsap.to(prevImg, {
                    opacity: 0,
                    xPercent: -50,
                    x: direction * -50,
                    duration: 0.45,
                    ease: 'power2.in',
                    overwrite: 'auto',
                })

            if (nextImg)
                gsap.fromTo(
                    nextImg,
                    { opacity: 0, xPercent: -50, x: direction * 80 },
                    {
                        opacity: 1,
                        xPercent: -50,
                        x: 0,
                        duration: 0.65,
                        ease: 'power3.out',
                        delay: 0.3,
                        overwrite: 'auto',
                    },
                )

            const prevDesc = descRefs.current[prev]
            const nextDesc = descRefs.current[next]

            if (prevDesc)
                gsap.to(prevDesc, {
                    opacity: 0,
                    y: -16,
                    duration: 0.35,
                    ease: 'power2.in',
                    overwrite: 'auto',
                })

            if (nextDesc)
                gsap.fromTo(
                    nextDesc,
                    { opacity: 0, y: 20 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.55,
                        ease: 'power3.out',
                        delay: 0.3,
                        overwrite: 'auto',
                    },
                )

            scrambleEl(title1Ref.current, SLIDES[next].title1)
            scrambleEl(title2Ref.current, SLIDES[next].title2)

            currentRef.current = next
            setActiveSlide(next)

            setTimeout(() => {
                isAnimatingRef.current = false
            }, 800)
        },
        [scrambleEl],
    )

    const prev = useCallback(() => {
        const next = (currentRef.current - 1 + SLIDES.length) % SLIDES.length
        if (slideTimerRef.current) clearInterval(slideTimerRef.current)
        goToSlide(next, -1)
        resetSlideTimer()
    }, [goToSlide])

    const next = useCallback(() => {
        const n = (currentRef.current + 1) % SLIDES.length
        if (slideTimerRef.current) clearInterval(slideTimerRef.current)
        goToSlide(n, 1)
        resetSlideTimer()
    }, [goToSlide])

    const resetSlideTimer = useCallback(() => {
        if (slideTimerRef.current) clearInterval(slideTimerRef.current)
        slideTimerRef.current = setInterval(() => {
            if (document.hidden) return
            const n = (currentRef.current + 1) % SLIDES.length
            goToSlide(n, 1)
        }, 5000)
    }, [goToSlide])

    // ── 1. Entry animation ────────────────────────────────────────────────────
    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })

            // Left: title desde abajo
            tl.fromTo(
                '.h-title-line',
                { y: '110%' },
                { y: '0%', duration: 1.1, stagger: 0.12 },
                0.2,
            )

            // Left: navigation
            tl.fromTo('.h-nav', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 }, 0.8)

            // Center: image clip-path reveal desde abajo
            tl.fromTo(
                '.h-img-active',
                { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
                { clipPath: 'inset(0% 0 0 0)', opacity: 1, duration: 1.5 },
                0.0,
            )

            // Right: panel desde la derecha
            tl.fromTo(
                '.h-right',
                { opacity: 0, x: 48 },
                { opacity: 1, x: 0, duration: 1.1, ease: 'power3.out' },
                0.4,
            )

            // Right: desc y botones en cascada
            tl.fromTo(
                '.h-desc-active',
                { opacity: 0, y: 24 },
                { opacity: 1, y: 0, duration: 0.7 },
                0.75,
            )
            tl.fromTo(
                '.h-btn',
                { opacity: 0, y: 18, scale: 0.93 },
                { opacity: 1, y: 0, scale: 1, duration: 0.55, stagger: 0.1 },
                0.9,
            )
            tl.fromTo('.h-logos', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6 }, 1.05)
        }, containerRef)
        return () => ctx.revert()
    }, [])

    // ── 2. Scroll Animations (Immersive Zoom & Fade) ───────────────────────────
    useEffect(() => {
        const ctx = gsap.context(() => {
            // Timeline enlazada al Scroll
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top top',
                    end: '+=85%', // La animación completa abarcará 85% de la altura, garantizando desaparecer
                    scrub: 0.5, // Scrub mucho más rápido y ajustado
                    pin: true, // Fija la sección completamente
                    pinSpacing: false, // Permite que la siguiente sección suba invisiblemente por debajo
                },
            })

            // 1. Ocultar los laterales y textos casi de forma instantánea al scrollear
            tl.fromTo(
                '.h-right, .h-nav, .flex-col.gap-5, h1',
                { opacity: 1, scale: 1, filter: 'blur(0px)' },
                {
                    opacity: 0,
                    scale: 0.9,
                    filter: 'blur(8px)',
                    duration: 0.15,
                    ease: 'power2.inOut',
                    immediateRender: false,
                },
                0,
            )

            // 2. Zoom extremo acelerado en la imagen principal
            tl.fromTo(
                '.h-img-wrap',
                { scale: 1, yPercent: 0 },
                {
                    scale: 8,
                    yPercent: 30,
                    duration: 0.45,
                    ease: 'power3.in',
                    immediateRender: false,
                },
                0,
            )

            // 3. Fundido de desaparición temprana para evitar bloquear el contenido subyacente
            // Comienza sumamente rápido (en el '0.3' absoluto del timeline) para desaparecer por completo
            tl.fromTo(
                '.h-hero-content, .h-bg-ambient',
                { opacity: 1 },
                { opacity: 0, duration: 0.45, immediateRender: false },
                0.25,
            )
        }, containerRef)
        return () => ctx.revert()
    }, [])

    // ── 3. Auto-rotate slides ─────────────────────────────────────────────────
    useEffect(() => {
        resetSlideTimer()
        return () => {
            if (slideTimerRef.current) clearInterval(slideTimerRef.current)
        }
    }, [resetSlideTimer])

    // ── 4. Flip vertical de logos — cada posición cambia a distinto ritmo ──────
    useEffect(() => {
        const OFFSETS = [0, 1400, 2600] // desfase entre cada columna de logo
        const timers: ReturnType<typeof setTimeout>[] = []

        const schedulFlip = (pos: number) => {
            const t = setTimeout(() => {
                if (document.hidden) {
                    schedulFlip(pos)
                    return
                }

                setFlipping((prev) => {
                    const n = [...prev]
                    n[pos] = true
                    return n
                })

                setTimeout(() => {
                    setLogoIndices((prev) => {
                        const n = [...prev]
                        n[pos] = (n[pos] + 3) % ALL_LOGOS.length // avanza de 3 en 3 para no repetir
                        return n
                    })
                }, 300)
                setTimeout(() => {
                    setFlipping((prev) => {
                        const n = [...prev]
                        n[pos] = false
                        return n
                    })
                    schedulFlip(pos)
                }, 700)
            }, 3000 + OFFSETS[pos])
            timers.push(t)
        }

        OFFSETS.forEach((_, i) => schedulFlip(i))

        return () => timers.forEach(clearTimeout)
    }, [])

    // ── 5. Idle scramble ──────────────────────────────────────────────────────
    useEffect(() => {
        scrambleTimerRef.current = setTimeout(() => {
            scrambleIntervalRef.current = setInterval(() => {
                if (document.hidden || isAnimatingRef.current) return

                const el = title2Ref.current
                if (!el) return
                const text = SLIDES[currentRef.current].title2
                const proxy = { p: 0 }
                gsap.to(proxy, {
                    p: 1,
                    duration: 1.2,
                    ease: 'power2.inOut',
                    overwrite: 'auto',
                    onUpdate: () => {
                        let str = ''
                        const tick = Math.floor(Date.now() / 140)
                        for (let i = 0; i < text.length; i++) {
                            const resolve = (i / text.length) * 0.6 + 0.4
                            if (proxy.p >= resolve) str += text[i]
                            else str += CHAR_SET[(tick * (i * 5 + 3)) % CHAR_SET.length]
                        }
                        el.innerText = str
                    },
                })
            }, 8000)
        }, 4000)

        return () => {
            if (scrambleTimerRef.current) clearTimeout(scrambleTimerRef.current)
            if (scrambleIntervalRef.current) clearInterval(scrambleIntervalRef.current)
        }
    }, [])

    // ─────────────────────────────────────────────────────────────────────────
    return (
        <section
            ref={containerRef}
            className="relative z-50 w-full h-[100dvh] overflow-hidden bg-transparent transition-colors duration-700"
        >
            {/* Fondo oscuro especial para IA */}
            <div
                className="absolute inset-0 pointer-events-none transition-colors duration-700 z-[-1]"
                style={{
                    backgroundColor:
                        activeSlide === 2 ? 'rgba(7, 3, 20, 0.98)' : 'rgba(0, 0, 0, 0)',
                }}
            />

            <div className="h-bg-ambient absolute inset-0 w-full h-full pointer-events-none">
                <svg className="absolute inset-0 w-full h-full opacity-[0.03]" aria-hidden>
                    <defs>
                        <pattern id="hg" width="60" height="60" patternUnits="userSpaceOnUse">
                            <path
                                d="M 60 0 L 0 0 0 60"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="0.8"
                            />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#hg)" />
                </svg>
            </div>

            <div className="h-hero-content relative z-10 grid grid-rows-[auto_1fr_auto] lg:grid-rows-1 lg:grid-cols-[23%_45%_32%] h-full w-full origin-center">
                <div className="flex flex-col justify-start lg:justify-between z-10 pt-20 pb-0 px-6 lg:px-0 lg:pt-28 lg:pb-10 lg:pl-14 lg:pr-6 h-auto lg:h-full gap-6 lg:gap-0">
                    <div>
                        <h1 className="font-nunito font-black leading-none lg:leading-tight tracking-[-0.02em]">
                            <div className="overflow-hidden pb-2 lg:pb-4">
                                <div
                                    ref={title1Ref}
                                    className={`h-title-line text-[clamp(2rem,7vw,3.2rem)] lg:text-[clamp(1.5rem,2.4vw,2.8rem)] whitespace-normal lg:whitespace-nowrap transition-colors duration-700 ${activeSlide === 2 ? 'text-zinc-100' : 'text-slate-900 dark:text-zinc-100'}`}
                                >
                                    {SLIDES[0].title1}
                                </div>
                            </div>
                            <div className="overflow-hidden pb-3 lg:pb-5">
                                <div
                                    ref={title2Ref}
                                    className="h-title-line text-[clamp(2rem,7vw,3.2rem)] lg:text-[clamp(1.5rem,2.4vw,2.8rem)] bg-clip-text text-transparent whitespace-normal lg:whitespace-nowrap transition-all duration-700"
                                    style={{
                                        backgroundImage:
                                            activeSlide === 2
                                                ? 'linear-gradient(135deg, #a855f7 10%, #3b82f6 100%)'
                                                : 'linear-gradient(135deg, #0ACE3C 10%, #079ACD 100%)',
                                    }}
                                >
                                    {SLIDES[0].title2}
                                </div>
                            </div>
                        </h1>
                        <div
                            className="mt-2 lg:mt-4 h-[3px] w-12 rounded-full transition-all duration-700"
                            style={{
                                background:
                                    activeSlide === 2
                                        ? 'linear-gradient(to right, #a855f7, #3b82f6)'
                                        : 'linear-gradient(to right, #0ACE3C, #079ACD)',
                            }}
                        />
                    </div>

                    <div className="hidden lg:flex flex-col gap-6 lg:gap-5">
                        {[
                            { value: '10+', label: 'Años' },
                            { value: '100+', label: 'Proyectos' },
                            { value: '19', label: 'Países' },
                        ].map((s) => (
                            <div key={s.label} className="flex flex-col">
                                <span
                                    className="text-[clamp(1.8rem,5vw,3rem)] font-black font-nunito leading-none bg-clip-text text-transparent transition-all duration-700"
                                    style={{
                                        backgroundImage:
                                            activeSlide === 2
                                                ? 'linear-gradient(135deg, #a855f7, #3b82f6)'
                                                : 'linear-gradient(135deg, #0ACE3C, #079ACD)',
                                    }}
                                >
                                    {s.value}
                                </span>
                                <span
                                    className={`text-[11px] font-semibold mt-0.5 leading-snug transition-colors duration-700 ${activeSlide === 2 ? 'text-zinc-300' : 'text-slate-500 dark:text-zinc-500'}`}
                                >
                                    {s.label}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Navegación Desktop */}
                    <div className="h-nav hidden lg:flex items-center gap-4">
                        {/* Flecha izquierda */}
                        <button
                            onClick={prev}
                            aria-label="Anterior"
                            className={`group w-10 h-10 rounded-full border-2 border-zinc-200 dark:border-zinc-700 flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-110 active:scale-95 shrink-0 ${activeSlide === 2 ? 'hover:border-purple-500' : 'hover:border-[#0ACE3C]'}`}
                        >
                            <svg
                                width="14"
                                height="14"
                                viewBox="0 0 16 16"
                                fill="none"
                                className={`transition-colors duration-300 stroke-slate-500 dark:stroke-zinc-400 ${activeSlide === 2 ? 'group-hover:stroke-purple-500' : 'group-hover:stroke-[#0ACE3C]'}`}
                            >
                                <path
                                    d="M10 3L5 8L10 13"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </button>

                        {/* Puntos indicadores */}
                        <div className="flex items-center gap-2">
                            {SLIDES.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => goToSlide(i, i > activeSlide ? 1 : -1)}
                                    aria-label={`Ir al slide ${i + 1}`}
                                    className="rounded-full cursor-pointer transition-all duration-400"
                                    style={{
                                        width: i === activeSlide ? 22 : 8,
                                        height: 8,
                                        background:
                                            i === activeSlide
                                                ? activeSlide === 2
                                                    ? 'linear-gradient(to right, #a855f7, #3b82f6)'
                                                    : 'linear-gradient(to right, #0ACE3C, #079ACD)'
                                                : 'rgba(150,150,150,0.35)',
                                        boxShadow:
                                            i === activeSlide
                                                ? activeSlide === 2
                                                    ? '0 0 10px rgba(168,85,247,0.55)'
                                                    : '0 0 10px rgba(10,206,60,0.55)'
                                                : 'none',
                                    }}
                                />
                            ))}
                        </div>

                        {/* Flecha derecha */}
                        <button
                            onClick={next}
                            aria-label="Siguiente"
                            className={`group w-10 h-10 rounded-full border-2 border-zinc-200 dark:border-zinc-700 flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-110 active:scale-95 shrink-0 ${activeSlide === 2 ? 'hover:border-purple-500' : 'hover:border-[#0ACE3C]'}`}
                        >
                            <svg
                                width="14"
                                height="14"
                                viewBox="0 0 16 16"
                                fill="none"
                                className={`transition-colors duration-300 stroke-slate-500 dark:stroke-zinc-400 ${activeSlide === 2 ? 'group-hover:stroke-purple-500' : 'group-hover:stroke-[#0ACE3C]'}`}
                            >
                                <path
                                    d="M6 3L11 8L6 13"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* ╔═══════════════════════════════╗
                    ║  CENTRO — Imagen principal    ║
                    ║  Anclada al fondo             ║
                    ╚═══════════════════════════════╝ */}
                <div className="relative z-0 flex items-end justify-center pointer-events-none lg:pointer-events-auto w-full h-full">
                    <div
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[60%] lg:h-[55%] z-0 transition-colors duration-700"
                        style={{
                            background:
                                activeSlide === 2
                                    ? 'radial-gradient(ellipse at 50% 100%, rgba(168,85,247,0.2) 0%, transparent 70%)'
                                    : 'radial-gradient(ellipse at 50% 100%, rgba(10,206,60,0.15) 0%, transparent 70%)',
                        }}
                    />

                    <div className="h-img-wrap relative lg:absolute flex items-end justify-center w-full h-full lg:h-full lg:w-[110%] lg:left-[-5%] bottom-0 mt-auto">
                        {SLIDES.map((slide, i) => (
                            <img
                                key={i}
                                ref={(el) => {
                                    imgRefs.current[i] = el
                                }}
                                src={slide.image}
                                alt={slide.title1}
                                className={`absolute left-1/2 object-contain object-bottom select-none ${i === 0 ? 'h-img-active' : ''}`}
                                style={{
                                    bottom: i === 2 ? '-3%' : '0',
                                    opacity: i === 0 ? 1 : 0,
                                    transform: 'translateX(-50%)',
                                    height: i === 2 ? '94%' : '88%',
                                    width: 'auto',
                                    maxWidth: '100%',
                                }}
                                draggable={false}
                            />
                        ))}
                    </div>
                </div>
                <div className="h-right flex flex-col justify-end z-10 pb-6 pt-2 px-6 lg:px-0 lg:pt-28 lg:pb-10 lg:pr-14 lg:pl-6 text-center lg:text-right h-auto lg:h-full mt-auto pointer-events-auto">
                    <div className="relative mb-4 h-[75px] lg:h-[180px]">
                        {SLIDES.map((slide, i) => (
                            <div
                                key={i}
                                ref={(el) => {
                                    descRefs.current[i] = el
                                }}
                                className={`absolute inset-0 flex flex-col gap-1 lg:gap-3 items-center lg:items-end ${i === 0 ? 'h-desc-active' : ''}`}
                                style={{
                                    opacity: i === 0 ? 1 : 0,
                                    pointerEvents: i === activeSlide ? 'auto' : 'none',
                                }}
                            >
                                <p
                                    className="text-[10px] lg:text-[13px] font-black uppercase tracking-[0.35em] transition-colors duration-700"
                                    style={{ color: activeSlide === 2 ? '#a855f7' : '#0ACE3C' }}
                                >
                                    {SLIDE_SUBTITLES[i]}
                                </p>
                                <p
                                    className={`text-[0.8rem] lg:text-[0.95rem] leading-snug lg:leading-relaxed max-w-[95%] lg:max-w-none transition-colors duration-700 ${activeSlide === 2 ? 'text-zinc-200' : 'text-slate-600 dark:text-zinc-300'}`}
                                >
                                    {slide.desc}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="flex flex-row flex-nowrap gap-2 justify-center lg:justify-end mb-4 lg:mb-10 w-full">
                        <Link
                            href="/soluciones"
                            className="h-btn flex-1 lg:flex-none inline-flex justify-center items-center px-2 lg:px-4 py-2 lg:py-2.5 rounded-lg font-bold text-white text-[10px] lg:text-xs will-change-transform transition-all duration-700 hover:scale-[1.03] active:scale-95 whitespace-nowrap"
                            style={{
                                background:
                                    activeSlide === 2
                                        ? 'linear-gradient(135deg, #a855f7 0%, #3b82f6 100%)'
                                        : 'linear-gradient(135deg, #0ACE3C 0%, #079ACD 100%)',
                                boxShadow:
                                    activeSlide === 2
                                        ? '0 8px 20px -5px rgba(168,85,247,0.4)'
                                        : '0 8px 20px -5px rgba(10,206,60,0.4)',
                            }}
                        >
                            Ver soluciones
                        </Link>
                        <Link
                            href="/nosotros"
                            className={`h-btn flex-1 lg:flex-none inline-flex justify-center items-center px-2 lg:px-4 py-2 lg:py-2.5 rounded-lg font-bold text-[10px] lg:text-xs border-2 transition-colors duration-700 active:scale-95 whitespace-nowrap ${activeSlide === 2 ? 'text-zinc-100 border-zinc-700 hover:border-purple-500 bg-black/20 backdrop-blur-sm' : 'text-slate-800 dark:text-zinc-100 border-zinc-200 dark:border-zinc-700 hover:border-[#0ACE3C]'}`}
                        >
                            Conocer el plan
                        </Link>
                    </div>

                    {/* Navegación Mobile (Aparece sólo abajo) */}
                    <div className="h-nav flex lg:hidden items-center justify-center gap-4 mt-2 mb-2 w-full">
                        <button
                            onClick={prev}
                            aria-label="Anterior"
                            className={`group w-10 h-10 rounded-full border-2 border-zinc-200 dark:border-zinc-700 flex items-center justify-center cursor-pointer transition-all hover:scale-110 active:scale-95 shrink-0 ${activeSlide === 2 ? 'hover:border-purple-500' : 'hover:border-[#0ACE3C]'}`}
                        >
                            <svg
                                width="14"
                                height="14"
                                viewBox="0 0 16 16"
                                fill="none"
                                className={`transition-colors group-hover:stroke-[#0ACE3C] stroke-slate-500 dark:stroke-zinc-400 ${activeSlide === 2 ? 'group-hover:stroke-purple-500' : 'group-hover:stroke-[#0ACE3C]'}`}
                            >
                                <path
                                    d="M10 3L5 8L10 13"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </button>

                        <div className="flex items-center gap-2">
                            {SLIDES.map((_, i) => (
                                <button
                                    key={`mob-${i}`}
                                    onClick={() => goToSlide(i, i > activeSlide ? 1 : -1)}
                                    aria-label={`Ir al slide ${i + 1}`}
                                    className="rounded-full cursor-pointer transition-all duration-400"
                                    style={{
                                        width: i === activeSlide ? 22 : 8,
                                        height: 8,
                                        background:
                                            i === activeSlide
                                                ? activeSlide === 2
                                                    ? 'linear-gradient(to right, #a855f7, #3b82f6)'
                                                    : 'linear-gradient(to right, #0ACE3C, #079ACD)'
                                                : 'rgba(150,150,150,0.35)',
                                        boxShadow:
                                            i === activeSlide
                                                ? activeSlide === 2
                                                    ? '0 0 10px rgba(168,85,247,0.55)'
                                                    : '0 0 10px rgba(10,206,60,0.55)'
                                                : 'none',
                                    }}
                                />
                            ))}
                        </div>

                        <button
                            onClick={next}
                            aria-label="Siguiente"
                            className={`group w-10 h-10 rounded-full border-2 border-zinc-200 dark:border-zinc-700 flex items-center justify-center cursor-pointer transition-all hover:scale-110 active:scale-95 shrink-0 ${activeSlide === 2 ? 'hover:border-purple-500' : 'hover:border-[#0ACE3C]'}`}
                        >
                            <svg
                                width="14"
                                height="14"
                                viewBox="0 0 16 16"
                                fill="none"
                                className={`transition-colors group-hover:stroke-[#0ACE3C] stroke-slate-500 dark:stroke-zinc-400 ${activeSlide === 2 ? 'group-hover:stroke-purple-500' : 'group-hover:stroke-[#0ACE3C]'}`}
                            >
                                <path
                                    d="M6 3L11 8L6 13"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </button>
                    </div>

                    <div className="h-logos mt-auto hidden lg:block">
                        <p
                            className={`text-[9px] uppercase tracking-[0.42em] font-bold mb-4 text-right transition-colors duration-700 ${activeSlide === 2 ? 'text-zinc-400' : 'text-slate-400 dark:text-zinc-600'}`}
                        >
                            Empresas que confían en nosotros
                        </p>
                        <div className="grid grid-cols-3 gap-5">
                            {[0, 1, 2].map((pos) => (
                                <div
                                    key={pos}
                                    className="flex items-center justify-center h-16"
                                    style={{ perspective: '700px' }}
                                >
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={`/img/nosotros/clientes/${ALL_LOGOS[logoIndices[pos]]}`}
                                        alt="Cliente"
                                        className="max-h-full max-w-full object-contain filter grayscale hover:grayscale-0 hover:opacity-100 opacity-65 transition-all duration-300"
                                        style={{
                                            transform: flipping[pos]
                                                ? 'rotateX(90deg)'
                                                : 'rotateX(0deg)',
                                            transition: flipping[pos]
                                                ? 'transform 0.3s ease-in'
                                                : 'transform 0.35s ease-out, filter 0.3s, opacity 0.3s',
                                        }}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
