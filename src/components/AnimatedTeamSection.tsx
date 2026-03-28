'use client'

import React, { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const teamGrid = [
    {
        id: 'adriana',
        name: 'Adriana Hernández',
        role: 'CFO',
        imgSrc: '/img/nosotros/team/adriana.png',
        topOffset: '-3rem',
        imgClasses: 'w-96 object-cover rounded-lg',
    },
    {
        id: 'angel',
        name: 'Angel de Jesus',
        role: 'IT Manager',
        imgSrc: '/img/nosotros/team/angel.png',
        topOffset: '3rem',
        imgClasses: 'w-56 object-contain rounded-lg',
    },
    {
        id: 'felipe',
        name: 'Felipe Ramírez',
        role: 'CEO / CTO',
        imgSrc: '/img/nosotros/team/felipe.png',
        topOffset: '-3rem',
        imgClasses: 'w-64 h-64 object-contain rounded-lg',
    },
    {
        id: 'miguel',
        name: 'Miguel Angel Vera',
        role: 'Head of Engineering',
        imgSrc: '/img/nosotros/team/miguel.png',
        topOffset: '3rem',
        imgClasses: 'w-56 object-contain rounded-lg',
    },
    {
        id: 'vania',
        name: 'Vania Lidia Torres',
        role: 'Sales Manager',
        imgSrc: '/img/nosotros/team/vania.png',
        topOffset: '-3rem',
        imgClasses: 'w-96 object-cover rounded-lg',
    },
]

const memberDescriptions = {
    adriana: {
        title: 'Chief Financial Officer',
        desc: 'Adriana lidera la estrategia financiera de Digyto, asegurando la salud económica y el crecimiento sostenible de la empresa.',
    },
    angel: {
        title: 'IT Manager',
        desc: 'Angel es el responsable de la infraestructura tecnológica. Garantiza que nuestros sistemas sean robustos, seguros y eficientes, permitiendo que el equipo trabaje sin interrupciones.',
    },
    felipe: {
        title: 'Chief Executive Officer & Chief Technology Officer',
        desc: 'Felipe es el visionario detrás de Digyto. Como CEO y CTO, combina su liderazgo empresarial con una profunda experiencia técnica para guiar la innovación y la estrategia.',
    },
    miguel: {
        title: 'Head of Engineering',
        desc: 'Miguel Angel dirige nuestro equipo de desarrollo. Su liderazgo técnico es fundamental para construir soluciones de alta calidad y fomentar una cultura de excelencia en ingeniería.',
    },
    vania: {
        title: 'Sales Manager',
        desc: 'Vania está al frente de nuestro equipo de ventas, construyendo relaciones sólidas con los clientes y asegurando que nuestras soluciones lleguen a quienes más las necesitan.',
    },
}

export default function AnimatedTeamSection() {
    const containerRef = useRef<HTMLElement>(null)
    const textContainerRef = useRef<HTMLDivElement>(null)

    useLayoutEffect(() => {
        if (!containerRef.current) return

        let ctx = gsap.context(() => {
            const gridItems = gsap.utils.toArray('.grid-item') as HTMLElement[]
            const introDiv = document.querySelector('.team-intro')
            const textPanel = textContainerRef.current

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top top',
                    end: '+=5000', // Duración para que dé tiempo de bajar y subir a cada uno
                    pin: true,
                    scrub: 1,
                },
            })

            // 1. El título desaparece y el Grid principal se desplaza hacia la parte SUPERIOR
            // sin salir de la pantalla, dejando espacio abajo para la imagen y el texto.
            tl.to(introDiv, { opacity: 0, scale: 0.9, y: -50, duration: 1 })
            // Subimos el bloque "pegado" 40px extra
            tl.to(
                '.team-grid-container',
                { y: () => `-${Math.round(window.innerHeight * 0.15 + 60)}px`, duration: 1 },
                '<',
            )
            tl.to(textPanel, { opacity: 1, duration: 0.5 })

            // A partir de aquí, el grid siempre queda visible arriba.
            // Bajamos en protagonismo todos, y luego destacamos al activo.
            tl.to(gridItems, { opacity: 0.4, scale: 0.85, duration: 0.5 }, '<')

            // 2. Orden de presentación solicitado
            const sequence = ['adriana', 'vania', 'angel', 'miguel', 'felipe']

            const setText = (memberId: string) => {
                const descData = (memberDescriptions as any)[memberId]
                if (!textPanel || !descData) return

                textPanel.innerHTML = `
                    <h3 class="text-4xl md:text-5xl font-extrabold text-slate-800 dark:text-zinc-100 font-nunito leading-tight mb-2">
                        ${descData.title}
                    </h3>
                    <p class="text-xl md:text-2xl text-slate-600 dark:text-zinc-400 mt-4 max-w-3xl mx-auto">
                        ${descData.desc}
                    </p>
                `
            }

            const shadow = 'drop-shadow(0 20px 13px rgb(0 0 0 / 0.15))'
            const noShadow = 'drop-shadow(0 0 0 rgb(0 0 0 / 0))'

            const firstId = sequence[0]
            const firstEl = document.querySelector(`.grid-${firstId}`)

            // Primer miembro entra (queda destacado abajo)
            tl.call(() => setText(firstId))
            tl.to(firstEl, {
                y: '35vh',
                scale: 1.15,
                opacity: 1,
                zIndex: 20,
                filter: shadow,
                duration: 1,
            })
            tl.to({}, { duration: 0.6 })

            // Swaps: mientras el actual sube, el siguiente baja (solapados)
            for (let i = 0; i < sequence.length - 1; i++) {
                const currentId = sequence[i]
                const nextId = sequence[i + 1]
                const currentEl = document.querySelector(`.grid-${currentId}`)
                const nextEl = document.querySelector(`.grid-${nextId}`)

                const swapLabel = `swap-${currentId}-to-${nextId}`
                tl.add(swapLabel)

                // Excepción solicitada: en Miguel → Felipe NO hay cruce.
                // Primero sube Miguel, y recién después baja Felipe.
                const noCross = currentId === 'miguel' && nextId === 'felipe'

                if (noCross) {
                    // Fade out del texto y sube el actual
                    tl.to(textPanel, { opacity: 0, duration: 0.25 }, swapLabel)
                    tl.to(
                        currentEl,
                        {
                            y: 0,
                            scale: 0.85,
                            opacity: 0.4,
                            zIndex: 1,
                            filter: noShadow,
                            duration: 1,
                        },
                        swapLabel,
                    )

                    // Luego actualiza el texto y baja el siguiente
                    tl.call(() => setText(nextId), [], `${swapLabel}+=1`)
                    tl.to(textPanel, { opacity: 1, duration: 0.25 }, `${swapLabel}+=1`)

                    // En Miguel → Felipe: ocultar a todos excepto Felipe
                    const everyoneExceptNext = gridItems.filter(
                        (item) => !item.classList.contains(`grid-${nextId}`),
                    )
                    tl.to(
                        everyoneExceptNext,
                        { opacity: 0, scale: 0.8, duration: 0.5 },
                        `${swapLabel}+=1`,
                    )
                    tl.to(
                        nextEl,
                        {
                            // Baja poquito y agranda más para destacar
                            y: '10vh',
                            scale: 1.35,
                            opacity: 1,
                            zIndex: 20,
                            filter: shadow,
                            duration: 1,
                        },
                        `${swapLabel}+=1`,
                    )
                } else {
                    // Crossfade del texto y update en el medio
                    tl.to(textPanel, { opacity: 0, duration: 0.25 }, swapLabel)
                    tl.call(() => setText(nextId), [], `${swapLabel}+=0.25`)
                    tl.to(textPanel, { opacity: 1, duration: 0.25 }, `${swapLabel}+=0.25`)

                    // Solape: current sube al grid (estado base) y next baja al centro (destacado)
                    tl.to(
                        currentEl,
                        {
                            y: 0,
                            scale: 0.85,
                            opacity: 0.4,
                            zIndex: 1,
                            filter: noShadow,
                            duration: 1,
                        },
                        swapLabel,
                    )
                    tl.to(
                        nextEl,
                        {
                            y: '35vh',
                            scale: 1.15,
                            opacity: 1,
                            zIndex: 20,
                            filter: shadow,
                            duration: 1,
                        },
                        swapLabel,
                    )
                }

                tl.to({}, { duration: 0.6 })
            }

            // Regresar el último al grid (estado base) antes de restaurar todo
            const lastId = sequence[sequence.length - 1]
            const lastEl = document.querySelector(`.grid-${lastId}`)
            tl.to(lastEl, {
                y: 0,
                scale: 0.85,
                opacity: 0.4,
                zIndex: 1,
                filter: noShadow,
                duration: 1,
            })

            // Salida final global
            tl.to(gridItems, { opacity: 1, scale: 1, y: 0, filter: noShadow, duration: 0.7 })
            tl.to('.team-grid-container', { y: '0vh', duration: 1 })
            tl.to(textPanel, { opacity: 0, duration: 0.5 }, '<')
            tl.to(introDiv, { opacity: 1, scale: 1, y: 0, duration: 1 }, '<')
        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={containerRef}
            className="relative w-full h-screen overflow-hidden flex flex-col items-center pt-[15vh]"
        >
            {/* TEXTO INTRODUCTORIO (Se difuminará, pero al terminar recuperará su lugar) */}
            <div className="absolute top-[8vh] flex flex-col items-center w-full z-10 pointer-events-none px-6">
                <div className="team-intro flex flex-col w-full text-center mx-auto max-w-5xl">
                    <p className="uppercase font-extrabold font-nunito text-xl tracking-[0.5em] bg-linear-to-r from-[#0ACE9E] to-[#079ACD] bg-clip-text text-transparent">
                        Nuestro Equipo
                    </p>
                    <h1 className="text-5xl md:text-6xl font-extrabold text-slate-800 dark:text-zinc-100 mb-4 font-nunito">
                        El talento detrás de la innovación
                    </h1>
                    <p className="text-2xl md:text-3xl text-slate-900 dark:text-zinc-400 text-center font-nunito mt-8 mb-12">
                        El <b className="underline">éxito</b> de nuestras soluciones tecnológicas
                        está respaldado por un equipo de expertos y fundamentado en principios
                        sólidos.
                    </p>
                </div>
            </div>

            {/* CONTENEDOR DE LA CUADRÍCULA - NUNCA DESAPARECE */}
            <div className="team-grid-container w-full max-w-7xl relative z-20 flex flex-col justify-center items-center pointer-events-auto mt-[14vh] md:mt-[16vh]">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 items-center w-full px-8">
                    {teamGrid.map((member) => (
                        <div
                            key={`grid-${member.id}`}
                            className={`grid-item grid-${member.id} flex flex-col items-center justify-center relative will-change-transform`}
                            style={{
                                marginTop: member.topOffset, // En vez de usar transform inicial, usamos margin para no enloquecer a GSAP con transformY
                                transformOrigin: 'center center', // Escisión desde el centro
                            }}
                        >
                            <img
                                src={member.imgSrc}
                                alt={member.name}
                                className={member.imgClasses}
                            />
                            <div className="text-center mt-4">
                                <p className="text-xl font-bold font-nunito text-slate-800 dark:text-zinc-100">
                                    {member.name}
                                </p>
                                <p className="text-xl font-black font-nunito text-[#03B3DE]">
                                    {member.role}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* CONTENEDOR DEL TEXTO DETALLADO (Para cuando la foto baje) */}
            <div className="absolute bottom-[5vh] md:bottom-[10vh] w-full px-6 flex justify-center z-10 pointer-events-none">
                <div
                    ref={textContainerRef}
                    className="text-center w-full max-w-4xl opacity-0 bg-white/70 dark:bg-zinc-950/70 p-6 rounded-3xl"
                >
                    {/* El GSAP inyectará aquí los detalles de cada uno */}
                </div>
            </div>
        </section>
    )
}
