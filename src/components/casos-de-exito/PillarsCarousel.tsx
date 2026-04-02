'use client'

import React, { useState, useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { Flip } from 'gsap/all'

gsap.registerPlugin(Flip)

const INITIAL_PILLARS = [
    { id: 'p1', title: 'Negocios', tag: 'Estrategia', desc: 'Alineación Estratégica' },
    { id: 'p2', title: 'Procesos', tag: 'Eficiencia', desc: 'Optimizando el flujo' },
    { id: 'p3', title: 'Tecnología', tag: 'Infraestructura', desc: 'Cimientos Digitales' },
    { id: 'p4', title: 'Seguridad', tag: 'Confianza', desc: 'Blindaje Corporativo' },
    { id: 'p5', title: 'Personas', tag: 'Talento', desc: 'Capital Humano' },
]

export default function PillarsCarousel() {
    const containerRef = useRef<HTMLDivElement>(null)
    const [pillars, setPillars] = useState([...INITIAL_PILLARS])
    const [flipState, setFlipState] = useState<any>(null)

    // Automatización del carrusel cada 3 segundos
    useEffect(() => {
        const intervalId = setInterval(() => {
            // Capturamos el estado JUSTO ANTES de modificar el array
            const state = Flip.getState('.auto-flip-card')
            setFlipState(state)

            // Movemos el primer elemento al final de la cola
            setPillars((prev) => {
                const arr = [...prev]
                const first = arr.shift()
                if (first) arr.push(first)
                return arr
            })
        }, 3000)

        return () => clearInterval(intervalId)
    }, [])

    useLayoutEffect(() => {
        if (!flipState) return

        const ctx = gsap.context(() => {
            Flip.from(flipState, {
                targets: '.auto-flip-card',
                fade: true,
                absoluteOnLeave: true,
                duration: 0.8, // Una transición más suave y lujosa
                ease: 'power4.inOut',
                onEnter: (els) => {
                    gsap.fromTo(
                        els,
                        {
                            opacity: 0,
                            scale: 0,
                            transformOrigin: 'bottom right',
                        },
                        {
                            opacity: 1,
                            scale: 1,
                            duration: 0.8,
                            ease: 'power3.out',
                        },
                    )
                },
                onLeave: (els) => {
                    gsap.to(els, {
                        opacity: 0,
                        scale: 0,
                        transformOrigin: 'bottom left',
                        duration: 0.8,
                        ease: 'power3.inOut',
                    })
                },
            })
        }, containerRef)

        return () => ctx.revert()
    }, [pillars, flipState])

    return (
        <div className="flex flex-col w-full gap-6">
            <div
                ref={containerRef}
                className="flex py-6 px-2 md:px-6 gap-6 rounded-3xl min-h-[400px] w-full items-center overflow-hidden"
            >
                {pillars.map((pillar) => (
                    <div
                        key={pillar.id}
                        className="auto-flip-card flex-shrink-0 w-64 md:w-[22rem] h-[340px] rounded-[2rem] bg-gradient-to-br from-white/40 to-white/10 dark:from-zinc-800/60 dark:to-zinc-900/40 backdrop-blur-xl border border-white/30 dark:border-white/5 p-8 flex flex-col justify-end shadow-xl relative overflow-hidden group isolate"
                    >
                        {/* Brillo interno neon que aparece sutil */}
                        <div className="absolute inset-0 bg-gradient-to-br from-[#0ACE9E]/20 to-[#079ACD]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10" />

                        <span className="uppercase text-xs font-black tracking-[0.25em] mb-3 opacity-60 text-slate-800 dark:text-zinc-100">
                            {pillar.tag}
                        </span>
                        <h3 className="text-3xl font-black font-nunito leading-tight text-slate-800 dark:text-zinc-100">
                            {pillar.title}
                        </h3>
                        <p className="mt-4 text-sm font-medium text-slate-600 dark:text-zinc-400 max-w-[85%]">
                            {pillar.desc}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    )
}
