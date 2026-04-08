'use client'

import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const PHRASES = [
    { text: 'Digyto ha establecido ', highlight: false },
    { text: 'un modelo de negocio ', highlight: false },
    { text: 'basado ya sea en las ', highlight: false },
    { text: 'habilidades y experiencia ', highlight: true },
    { text: 'de nuestros profesionales ', highlight: false },
    { text: 'o en un ', highlight: false },
    { text: 'enfoque innovador y práctico ', highlight: true },
    { text: 'de nuestras soluciones orientadas, ', highlight: false },
    { text: 'alineadas a:', highlight: false },
]

export default function BusinessModelSection() {
    const sectionRef = useRef<HTMLElement>(null)
    const logoContainerRef = useRef<HTMLDivElement>(null)
    const textWrapperRef = useRef<HTMLDivElement>(null)
    const nodesContainerRef = useRef<HTMLDivElement>(null)

    // Elementos libres (Nodos/Chips)
    const FLOATING_NODES = [
        { text: 'Conocimiento', gradient: 'from-[#0ACE9E] to-[#079ACD]' },
        { text: 'Innovación Práctica', gradient: 'from-[#079ACD] to-blue-600' },
        { text: 'Resultados', gradient: 'from-blue-500 to-[#0ACE9E]' },
        { text: 'Sinergia', gradient: 'from-[#0ACE9E]/80 to-[#079ACD]/80' },
        {
            text: 'Evolución Continua',
            gradient: 'from-slate-400 to-slate-600 dark:from-zinc-400 dark:to-zinc-600',
        },
    ]

    useEffect(() => {
        const ctx = gsap.context(() => {
            // 1. Efecto Parallax magnético suave para el Logo con el movimiento del ratón
            const handleMouseMove = (e: MouseEvent) => {
                if (!logoContainerRef.current) return
                const { clientX, clientY } = e
                const xPos = (clientX / window.innerWidth - 0.5) * 20
                const yPos = (clientY / window.innerHeight - 0.5) * 20

                gsap.to(logoContainerRef.current, {
                    x: xPos,
                    y: yPos,
                    rotationY: xPos * 0.5,
                    rotationX: -yPos * 0.5,
                    ease: 'power3.out',
                    duration: 0.8,
                })
            }
            window.addEventListener('mousemove', handleMouseMove)

            // Flotación continua del logo
            gsap.to('.logo-img', {
                y: '-=15',
                duration: 2.5,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
            })

            // Scroll "Text Fill" (El texto principal reacciona con Scroll)
            const words = gsap.utils.toArray('.word-reveal')
            gsap.set(words, { opacity: 0.15 })

            gsap.to(words, {
                opacity: 1,
                stagger: 0.1,
                ease: 'none',
                scrollTrigger: {
                    trigger: textWrapperRef.current,
                    start: 'top 75%',
                    end: 'bottom 50%',
                    scrub: 0.5,
                },
            })

            // Nodos flotantes (pop in escalonado)
            gsap.fromTo(
                '.floating-node',
                { opacity: 0, scale: 0.5, y: 80, rotation: () => Math.random() * 20 - 10 },
                {
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    rotation: 0,
                    stagger: { amount: 1.2, from: 'random' },
                    ease: 'elastic.out(1.2, 0.5)',
                    scrollTrigger: {
                        trigger: nodesContainerRef.current,
                        start: 'top 85%',
                    },
                },
            )

            // Flotación perpetua e irregular (Efecto molécula / Libre)
            gsap.to('.floating-node', {
                y: () => '-=' + (Math.random() * 15 + 10),
                x: () => Math.random() * 10 - 5,
                rotation: () => Math.random() * 4 - 2,
                duration: () => 2 + Math.random() * 2,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
                delay: () => Math.random() * 2,
            })

            return () => {
                window.removeEventListener('mousemove', handleMouseMove)
            }
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={sectionRef}
            className="relative w-full py-24 md:py-32 bg-transparent z-20 overflow-hidden perspective-[1000px]"
        >
            {/* Lazo difuminado de fondo que conecta visualmente las secciones sin crear lineas */}
            <div className="absolute top-0 right-0 w-full h-[80%] bg-gradient-to-b from-[#0ACE9E]/5 to-[#079ACD]/5 opacity-50 blur-[100px] pointer-events-none -z-10" />

            <div className="w-full max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
                {/* ── LADO IZQUIERDO: STICKY STAGE ── */}
                <div className="col-span-1 lg:col-span-4 relative h-full">
                    <div className="lg:sticky lg:top-[30vh] flex flex-col items-start pt-10">
                        <div
                            ref={logoContainerRef}
                            className="relative mb-12 w-48 md:w-56 lg:w-[16rem] z-10 transform-style-3d"
                        >
                            <div className="absolute -inset-8 bg-gradient-to-tr from-[#0ACE9E] to-[#079ACD] opacity-25 blur-[40px] rounded-full" />
                            <img
                                src="/logos/logo.png"
                                alt="Digyto Logo Corporativo"
                                className="logo-img relative w-full h-auto drop-shadow-[0_20px_40px_rgba(10,206,158,0.25)] flex-shrink-0"
                            />
                        </div>

                        <div className="space-y-4">
                            <p className="uppercase font-extrabold font-nunito text-xs md:text-sm tracking-[0.3em] text-[#0ACE9E] flex items-center gap-4">
                                <span className="w-8 h-px bg-[#0ACE9E]"></span>
                                Sinergia & Visión
                            </p>
                            <h2 className="text-3xl md:text-5xl font-black font-nunito tracking-tighter text-[#0D1B3E] dark:text-zinc-100 leading-[1.1]">
                                El Cimiento <br /> de nuestro éxito.
                            </h2>
                        </div>
                    </div>
                </div>

                {/* ── LADO DERECHO: TEXTO INMERSIVO Y ELEMENTOS LIBRES ── */}
                <div className="col-span-1 lg:col-span-8 flex flex-col pt-10 lg:pt-[20vh] pb-16 lg:pb-32">
                    <div
                        ref={textWrapperRef}
                        className="text-4xl md:text-5xl lg:text-[4rem] font-extrabold font-nunito leading-[1.15] tracking-tight mb-16"
                    >
                        {PHRASES.map((phrase, i) => (
                            <span key={i}>
                                {phrase.text.split(' ').map((word, wIdx) => {
                                    if (!word) return null
                                    return (
                                        <span
                                            key={`${i}-${wIdx}`}
                                            className={`word-reveal inline-block mr-[0.25em] mb-[0.1em] ${
                                                phrase.highlight
                                                    ? 'bg-gradient-to-br from-[#0ACE9E] via-[#079ACD] to-[#056082] bg-clip-text text-transparent italic drop-shadow-sm'
                                                    : 'text-[#0D1B3E] dark:text-zinc-100'
                                            }`}
                                        >
                                            {word}
                                        </span>
                                    )
                                })}
                                <span className="inline-block w-[0.1em]"></span>
                            </span>
                        ))}
                    </div>

                    <div className="h-px w-full max-w-[80%] bg-gradient-to-r from-slate-200 dark:from-zinc-800 to-transparent flex-shrink-0 mb-16" />

                    {/* Efecto Molécula: Entidades libres y dispersas */}
                    <div
                        ref={nodesContainerRef}
                        className="relative w-full flex flex-wrap gap-4 md:gap-6 justify-start items-center max-w-4xl"
                    >
                        {FLOATING_NODES.map((node, i) => (
                            <div
                                key={i}
                                className="floating-node group cursor-default relative overflow-hidden backdrop-blur-xl bg-white/70 dark:bg-zinc-900/60 border border-slate-200/50 dark:border-zinc-800/50 shadow-xl dark:shadow-2xl dark:shadow-black/50 rounded-[2.5rem] px-8 py-5 lg:px-10 lg:py-6 flex items-center justify-center transition-colors hover:border-[#0ACE9E]/50 dark:hover:border-[#0ACE9E]/50"
                            >
                                <span
                                    className={`text-xl lg:text-[1.75rem] leading-none font-black font-nunito tracking-tight bg-gradient-to-r ${node.gradient} bg-clip-text text-transparent`}
                                >
                                    {node.text}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
