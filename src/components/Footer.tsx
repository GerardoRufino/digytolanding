'use client'

import React, { useEffect, useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const NAV_LINKS = [
    { label: 'Inicio', href: '/' },
    { label: 'Nosotros', href: '/nosotros' },
    { label: 'Caso de Éxito', href: '/casos-de-exito' },
    { label: 'Soluciones', href: '/soluciones' },
]

const SOCIAL_LINKS = [
    { label: 'Instagram', href: 'https://instagram.com', icon: InstagramIcon },
    { label: 'Facebook', href: 'https://facebook.com', icon: FacebookIcon },
    { label: 'TikTok', href: 'https://tiktok.com', icon: TikTokIcon },
    { label: 'LinkedIn', href: 'https://linkedin.com', icon: LinkedInIcon },
]

const LOCATIONS = [
    {
        country: 'México',
        address: 'Paseo de la Reforma 300 P9, Juárez, 06600 Ciudad de México, CDMX.',
    },
    {
        country: 'México',
        address: 'Paseo de la Reforma 300 P9, Juárez, 06600 Ciudad de México, CDMX.',
    },
]

function InstagramIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
    )
}

function FacebookIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
    )
}

function TikTokIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
            <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
        </svg>
    )
}

function LinkedInIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
    )
}

function PinIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            className="w-7 h-7"
        >
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 21c-4.418-4.418-7-7.582-7-10a7 7 0 1114 0c0 2.418-2.582 5.582-7 10z"
            />
            <circle cx={12} cy={11} r={2.5} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
}

function MailIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            className="w-5 h-5 shrink-0"
        >
            <rect x={2} y={4} width={20} height={16} rx={3} />
            <path strokeLinecap="round" strokeLinejoin="round" d="M2 7l10 7 10-7" />
        </svg>
    )
}

function PhoneIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            className="w-5 h-5 shrink-0"
        >
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6.62 10.79A15.05 15.05 0 0013.21 17.38l2.06-2.06a1 1 0 011.07-.24 11.36 11.36 0 003.55.71 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.36 11.36 0 00.71 3.55 1 1 0 01-.24 1.07l-2.35 2.17z"
            />
        </svg>
    )
}

export default function Footer() {
    const footerRef = useRef<HTMLElement>(null)
    const cardRef = useRef<HTMLDivElement>(null)
    const colRefs = useRef<(HTMLDivElement | null)[]>([])
    const locationRefs = useRef<(HTMLDivElement | null)[]>([])
    const socialRefs = useRef<(HTMLAnchorElement | null)[]>([])
    const navRefs = useRef<(HTMLAnchorElement | null)[]>([])
    const legalRefs = useRef<(HTMLDivElement | null)[]>([])

    useEffect(() => {
        const ctx = gsap.context(() => {
            // ── 1. Card entra desde abajo — solo y + opacity, SIN clipPath
            gsap.fromTo(
                cardRef.current,
                { opacity: 0, y: 80 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1.4,
                    ease: 'expo.out',
                    scrollTrigger: {
                        trigger: footerRef.current,
                        start: 'top 90%',
                        toggleActions: 'play none none reset',
                    },
                },
            )

            // ── 2. Columnas entran en stagger desde abajo ───────────────────
            gsap.fromTo(
                colRefs.current.filter(Boolean),
                { opacity: 0, y: 50 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.9,
                    stagger: 0.12,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: footerRef.current,
                        start: 'top 85%',
                        toggleActions: 'play none none reset',
                    },
                    delay: 0.3,
                },
            )

            // ── 3. Location cards flotan suavemente ─────────────────────────
            locationRefs.current.forEach((el, i) => {
                if (!el) return
                gsap.to(el, {
                    y: -10,
                    duration: 2.6 + i * 0.5,
                    ease: 'sine.inOut',
                    repeat: -1,
                    yoyo: true,
                    delay: i * 0.8,
                })
            })

            // ── 5. Links de redes — entrada con escala ──────────────────────
            gsap.fromTo(
                socialRefs.current.filter(Boolean),
                { opacity: 0, x: -20, scale: 0.8 },
                {
                    opacity: 1,
                    x: 0,
                    scale: 1,
                    duration: 0.6,
                    stagger: 0.1,
                    ease: 'back.out(1.7)',
                    scrollTrigger: {
                        trigger: footerRef.current,
                        start: 'top 80%',
                        toggleActions: 'play none none reset',
                    },
                    delay: 0.6,
                },
            )

            // ── 6. Nav links dibujan desde la izquierda ─────────────────────
            gsap.fromTo(
                navRefs.current.filter(Boolean),
                { opacity: 0, x: -30 },
                {
                    opacity: 1,
                    x: 0,
                    duration: 0.6,
                    stagger: 0.1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: footerRef.current,
                        start: 'top 80%',
                        toggleActions: 'play none none reset',
                    },
                    delay: 0.45,
                },
            )

            // ── 7. Textos legales (esquinas) ─────────────────────────────────
            gsap.fromTo(
                legalRefs.current.filter(Boolean),
                { opacity: 0, y: 20 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: footerRef.current,
                        start: 'top 95%',
                        toggleActions: 'play none none reset',
                    },
                    delay: 0.6,
                },
            )
        }, footerRef)

        return () => ctx.revert()
    }, [])

    // ── Hover magnético en redes sociales ──────────────────────────────────────
    const handleSocialEnter = (el: HTMLAnchorElement | null) => {
        if (!el) return
        gsap.to(el, { scale: 1.15, y: -4, duration: 0.35, ease: 'power2.out' })
    }
    const handleSocialLeave = (el: HTMLAnchorElement | null) => {
        if (!el) return
        gsap.to(el, { scale: 1, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' })
    }

    // ── Hover shimmer en location cards ───────────────────────────────────────
    const handleLocEnter = (el: HTMLDivElement | null) => {
        if (!el) return
        gsap.to(el, { scale: 1.04, duration: 0.4, ease: 'power2.out' })
    }
    const handleLocLeave = (el: HTMLDivElement | null) => {
        if (!el) return
        gsap.to(el, { scale: 1, duration: 0.5, ease: 'elastic.out(1, 0.5)' })
    }

    return (
        <footer ref={footerRef} className="relative w-full bg-transparent pb-0 font-nunito">
            {/* ── MAIN CARD — Forma SVG exacta del diseño ──────────────────────── */}
            <div ref={cardRef} className="relative w-full">
                {/* SVG shape con gradiente — path exacto del diseño del usuario */}
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="1450"
                    height="631"
                    viewBox="0 0 1450 631"
                    fill="none"
                    preserveAspectRatio="none"
                    className="absolute inset-0 w-full h-full pointer-events-none"
                    aria-hidden
                >
                    <g>
                        <path
                            d="M5 55.9338C5 44.4522 16.4582 35.1445 30.5924 35.1445H552.174C572.767 35.1445 592.579 28.7401 607.541 17.2462C617.779 9.38198 631.334 5 645.425 5H803.741C819.013 5 833.804 9.33132 845.564 17.2462C862.747 28.8142 884.372 35.1445 906.689 35.1445H1419.41C1433.54 35.1445 1445 44.4522 1445 55.9338V583.983C1445 595.465 1433.54 604.772 1419.41 604.772H1284.18C1277.87 604.772 1271.79 606.665 1267.09 610.086L1252.67 620.593C1247.97 624.015 1241.89 625.908 1235.59 625.908H263.245C256.309 625.908 249.671 623.621 244.85 619.572L234.771 611.108C229.95 607.059 223.312 604.772 216.376 604.772H30.5924C16.4582 604.772 5 595.465 5 583.983V55.9338Z"
                            fill="url(#paint0_linear_157_413)"
                        />
                    </g>
                    <defs>
                        <linearGradient
                            id="paint0_linear_157_413"
                            x1="579"
                            y1="127.268"
                            x2="686.258"
                            y2="703.012"
                            gradientUnits="userSpaceOnUse"
                        >
                            <stop stopColor="#0ACE9E" />
                            <stop offset="1" stopColor="#079ACD" />
                        </linearGradient>
                    </defs>
                </svg>

                {/* ── CONTENT: Grid responsivo 2x2 y Row en Desktop ───────────── */}
                <div
                    className="relative z-10 w-full px-6 sm:px-10 lg:px-16 pt-32 pb-24
                    grid grid-cols-2 lg:flex lg:flex-row lg:items-start justify-items-center lg:justify-between gap-y-12 gap-x-4 lg:gap-8 min-h-[550px]"
                >
                    {/* ── 1. Acerca de Digyto ─────────────────────── */}
                    <div
                        ref={(el) => {
                            colRefs.current[0] = el
                        }}
                        className="col-span-2 w-full lg:w-[12%] lg:max-w-[200px] flex flex-col gap-4 items-center text-center shrink-0"
                    >
                        <h3 className="text-white font-black text-xl tracking-tight font-nunito">
                            Acerca de Digyto
                        </h3>
                        <p className="text-white/80 text-sm leading-[1.8] text-justify font-nunito">
                            Digyto es una empresa mexicana con más de 16 años de experiencia creando
                            productos digitales para todo tipo de sectores. Nuestras principales
                            soluciones para empresas son el Contact Center Cloud C3 y Digyto CRM,
                            colaborando en más de 35 proyectos de transformación donde hemos
                            colaborado, diseñado, desarrollado e implementado nuestras soluciones
                            tecnológicas.
                        </p>
                    </div>

                    {/* ── 2. Ubicaciones ──────────────────────────── */}
                    <div
                        ref={(el) => {
                            colRefs.current[1] = el
                        }}
                        className="col-span-1 w-full lg:flex-[1.5] lg:max-w-[550px] px-2 flex flex-col gap-5 items-center text-center shrink-0"
                    >
                        <h3 className="text-white font-black text-xl md:text-xl tracking-tight font-nunito">
                            Ubicaciones
                        </h3>
                        {/* Dos ubicaciones */}
                        <div className="flex flex-col xl:flex-row justify-center items-center gap-8 lg:gap-14 w-full">
                            {LOCATIONS.map((loc, i) => (
                                <div
                                    key={i}
                                    ref={(el) => {
                                        locationRefs.current[i] = el
                                    }}
                                    className="flex flex-col items-center gap-2 text-center will-change-transform"
                                    onMouseEnter={() => handleLocEnter(locationRefs.current[i])}
                                    onMouseLeave={() => handleLocLeave(locationRefs.current[i])}
                                >
                                    {/* Círculo con el icono pin */}
                                    <div
                                        className="w-12 h-12 rounded-full flex items-center justify-center text-white shrink-0"
                                        style={{
                                            border: '2px solid rgba(255,255,255,0.55)',
                                            background: 'rgba(255,255,255,0.08)',
                                        }}
                                    >
                                        <PinIcon />
                                    </div>
                                    <p className="text-white font-extrabold text-sm font-nunito">
                                        {loc.country}
                                    </p>
                                    <p className="text-white/75 text-[15px] sm:text-[15px] font-bold leading-[1.6] font-nunito max-w-[240px]">
                                        {loc.address}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ── 3. Mapa de Sitio ────────────────────────── */}
                    <div
                        ref={(el) => {
                            colRefs.current[2] = el
                        }}
                        className="col-span-1 w-full lg:flex-1 lg:max-w-[150px] flex flex-col gap-3 items-center text-center"
                    >
                        <h3 className="text-white font-black text-xl tracking-tight font-nunito">
                            Mapa de Sitio
                        </h3>
                        <nav className="flex flex-col gap-5 items-center">
                            {NAV_LINKS.map((link, i) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    ref={(el) => {
                                        navRefs.current[i] = el
                                    }}
                                    className="group relative text-white font-extrabold text-[12px] uppercase tracking-[0.3em] font-nunito"
                                >
                                    <span className="relative">
                                        {link.label}
                                        <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-white group-hover:w-full transition-all duration-300 ease-out rounded-full" />
                                    </span>
                                </Link>
                            ))}
                        </nav>
                    </div>

                    {/* ── 4. Síguenos ─────────────────────────────── */}
                    <div
                        ref={(el) => {
                            colRefs.current[3] = el
                        }}
                        className="col-span-1 w-full lg:flex-1 lg:max-w-[150px] flex flex-col gap-3 items-center text-center"
                    >
                        <h3 className="text-white font-black text-xl tracking-tight font-nunito">
                            Síguenos
                        </h3>
                        <div className="flex flex-col gap-5 items-center lg:items-start justify-center lg:justify-start w-fit text-center lg:text-left">
                            {SOCIAL_LINKS.map((social, i) => {
                                const Icon = social.icon
                                return (
                                    <a
                                        key={social.label}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        ref={(el) => {
                                            socialRefs.current[i] = el
                                        }}
                                        onMouseEnter={() =>
                                            handleSocialEnter(socialRefs.current[i])
                                        }
                                        onMouseLeave={() =>
                                            handleSocialLeave(socialRefs.current[i])
                                        }
                                        className="flex items-center gap-2 text-white font-extrabold text-[11px] uppercase tracking-[0.3em] font-nunito will-change-transform"
                                    >
                                        <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white/15 border border-white/25 shrink-0">
                                            <Icon />
                                        </span>
                                        {social.label}
                                    </a>
                                )
                            })}
                        </div>
                    </div>

                    {/* ── 5. Contáctanos ──────────────────────────── */}
                    <div
                        ref={(el) => {
                            colRefs.current[4] = el
                        }}
                        className="col-span-1 w-full lg:flex-1 lg:max-w-[200px] flex flex-col gap-3 items-center text-center"
                    >
                        <h3 className="text-white font-black text-xl tracking-tight font-nunito">
                            Contáctanos
                        </h3>
                        <div className="flex flex-col gap-5 lg:gap-3 items-center lg:items-start justify-center lg:justify-start w-fit text-center lg:text-left">
                            <a
                                href="mailto:hola@digyto.com"
                                className="group flex items-center gap-2.5 text-white/90 hover:text-white transition-colors duration-300"
                            >
                                <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-white/15 border border-white/25 group-hover:bg-white/25 transition-colors duration-300 shrink-0">
                                    <MailIcon />
                                </span>
                                <span className="text-sm font-semibold font-nunito group-hover:underline underline-offset-2">
                                    hola@digyto.com
                                </span>
                            </a>
                            <a
                                href="tel:+525518224204"
                                className="group flex items-center gap-2.5 text-white/90 hover:text-white transition-colors duration-300"
                            >
                                <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-white/15 border border-white/25 group-hover:bg-white/25 transition-colors duration-300 shrink-0">
                                    <PhoneIcon />
                                </span>
                                <span className="text-sm font-semibold font-nunito">
                                    +52 5518 22 42 04
                                </span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Textos legales (fuera del contenedor SVG) ─── */}
            <div className="w-full px-4 py-4 sm:px-6 flex items-center justify-between">
                <div
                    ref={(el) => {
                        legalRefs.current[0] = el
                    }}
                >
                    <p className="text-slate-800 dark:text-zinc-300 text-[10px] sm:text-[11px] uppercase tracking-[0.3em] font-nunito font-extrabold hover:text-slate-600 dark:hover:text-white transition-colors cursor-pointer">
                        Términos y Condiciones
                    </p>
                </div>
                <div
                    ref={(el) => {
                        legalRefs.current[1] = el
                    }}
                >
                    <p className="text-slate-800 dark:text-zinc-300 text-[10px] sm:text-[11px] uppercase tracking-[0.3em] font-nunito font-extrabold hover:text-slate-600 dark:hover:text-white transition-colors cursor-pointer">
                        Avisos de Privacidad
                    </p>
                </div>
            </div>
        </footer>
    )
}
