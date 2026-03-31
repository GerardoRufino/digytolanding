'use client'

import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const SOLUCIONES = [
    {
        id: '01',
        title: 'Telefonía',
        desc: 'Diferentes soluciones en telefonía que harán que tu negocio crezca a escala nacional y global.',
        features: [
            {
                title: 'Números virtuales',
                desc: 'Expanda el mercado, con presencia en México, Estados Unidos y otros países.',
            },
            {
                title: 'Telefonía VOIP',
                desc: 'Servicio de Telefonía por internet para realizar llamadas de manera sencilla y rápida.',
            },
            {
                title: 'Envío de SMS',
                desc: 'Realiza tus campañas de marketing y comunicación a través de SMS.',
            },
        ],
        action: 'Deseo saber más',
        color: '#0ACE3C',
        img: '/soluciones/img-telefonia.png',
    },
    {
        id: '02',
        title: 'Digybot',
        desc: 'Chatea con nuestro Chatbot como si fuera tu mejor amig@ y realiza tus operaciones al instante.',
        action: 'Deseo saber más',
        color: '#079ACD',
        img: '/soluciones/img-digybot.png',
    },
    {
        id: '03',
        title: 'Contact Center Cloud',
        desc: 'Acceso simple y completo de la Información de tu negocio desde cualquier lugar. Ahora es posible tener organizada tu fuerza de ventas y atención al clientes de forma ágil y sencilla.',
        action: 'Deseo saber más',
        color: '#0ACE9E',
        img: '/soluciones/AdminCallCenter.png',
    },
    {
        id: '04',
        title: 'CRM Digyto',
        desc: 'Que sus clientes sean el centro de su negocio, con información al instante sobre desempeño y métricas de su negocio.',
        action: 'Deseo saber más',
        color: '#10B981',
        img: '/soluciones/img-crmdigyto.png',
    },
    {
        id: '05',
        title: 'Minería de datos',
        desc: 'Acceso simple y completo de la Información de tu negocio desde cualquier lugar. Ahora es posible tener organizada tu fuerza de ventas y atención al clientes de forma ágil y sencilla.',
        action: 'Deseo saber más',
        color: '#3B82F6',
        img: '/soluciones/img-mineria.png',
    },
]

// Duplicamos las cartas exacto como pide CodePen para la ilusión óptica sin vacíos
const DOM_CARDS = [...SOLUCIONES, ...SOLUCIONES, ...SOLUCIONES]

export default function SolucionesSection() {
    const sectionRef = useRef<HTMLElement>(null)
    const activeIndexRef = useRef(0)
    const nextBtnRef = useRef<HTMLButtonElement>(null)
    const prevBtnRef = useRef<HTMLButtonElement>(null)

    useEffect(() => {
        let ctx = gsap.context(() => {
            const leftCards = gsap.utils.toArray('.left-card-content') as HTMLElement[]
            gsap.set(leftCards, { opacity: 0, visibility: 'hidden', y: 40 })
            gsap.set(leftCards[0], { opacity: 1, visibility: 'visible', y: 0 })

            const cards = gsap.utils.toArray('.deck-card-item') as HTMLElement[]
            gsap.set(cards, { xPercent: 400, opacity: 0, scale: 0, visibility: 'visible' })

            // ── MAGIA CODEPEN (NATIVA) SIN BUCLES TÓXICOS DE SCROLLBAR ── //
            const spacing = 0.1

            const animateFunc = (element: any) => {
                const tl = gsap.timeline()
                tl.fromTo(
                    element,
                    { scale: 0, opacity: 0 },
                    {
                        scale: 1,
                        opacity: 1,
                        zIndex: 100,
                        duration: 0.5,
                        yoyo: true,
                        repeat: 1,
                        ease: 'power1.in',
                        immediateRender: false,
                    },
                ).fromTo(
                    element,
                    { xPercent: 400 },
                    { xPercent: -400, duration: 1, ease: 'none', immediateRender: false },
                    0,
                )
                return tl
            }

            const buildSeamlessLoop = (
                items: any[],
                spacing: number,
                animateFunc: (el: any) => any,
            ) => {
                let overlap = Math.ceil(1 / spacing),
                    startTime = items.length * spacing + 0.5,
                    loopTime = (items.length + overlap) * spacing + 1,
                    rawSequence = gsap.timeline({ paused: true }),
                    seamlessLoop = gsap.timeline({
                        paused: true,
                        repeat: -1,
                        onRepeat() {
                            this._time === this._dur && (this._tTime += this._dur - 0.01)
                        },
                    }),
                    l = items.length + overlap * 2,
                    time,
                    i,
                    index

                for (i = 0; i < l; i++) {
                    index = i % items.length
                    time = i * spacing
                    rawSequence.add(animateFunc(items[index]), time)
                    i <= items.length && seamlessLoop.add('label' + i, time)
                }

                rawSequence.time(startTime)
                seamlessLoop
                    .to(rawSequence, {
                        time: loopTime,
                        duration: loopTime - startTime,
                        ease: 'none',
                    })
                    .fromTo(
                        rawSequence,
                        { time: overlap * spacing + 1 },
                        {
                            time: startTime,
                            duration: startTime - (overlap * spacing + 1),
                            immediateRender: false,
                            ease: 'none',
                        },
                    )
                return seamlessLoop
            }

            const seamlessLoop = buildSeamlessLoop(cards, spacing, animateFunc)
            const wrapTime = gsap.utils.wrap(0, seamlessLoop.duration())

            const playhead = { offset: 0 }

            // Un Tween normal lineal y saludable que navega desde la Carta 1 a la 5
            const scrubTween = gsap.to(playhead, {
                offset: spacing * (SOLUCIONES.length - 1),
                ease: 'none',
                onUpdate: () => {
                    seamlessLoop.time(wrapTime(playhead.offset))

                    let rawIndex = playhead.offset / spacing
                    let MathIndex = Math.round(rawIndex)

                    let aIndex = gsap.utils.clamp(0, SOLUCIONES.length - 1, MathIndex)

                    if (aIndex !== activeIndexRef.current) {
                        activeIndexRef.current = aIndex
                        gsap.to('.left-card-content', {
                            opacity: 0,
                            autoAlpha: 0,
                            y: -20,
                            duration: 0.3,
                            overwrite: true,
                        })
                        gsap.fromTo(
                            `.left-card-content-${aIndex}`,
                            { opacity: 0, autoAlpha: 0, y: 30 },
                            {
                                opacity: 1,
                                autoAlpha: 1,
                                y: 0,
                                duration: 0.5,
                                delay: 0.1,
                                ease: 'power2.out',
                                overwrite: true,
                            },
                        )
                    }
                },
            })

            const totalScrollDistance = SOLUCIONES.length * 700 // Largo razonable que no atrapa

            // Creador ScrollTrigger INOFENSIVO. Se alinea tu vista, la avanza hacia abajo limpia y te deja salir al footer en paz.
            const trigger = ScrollTrigger.create({
                trigger: sectionRef.current,
                start: 'top top',
                end: `+=${totalScrollDistance}`,
                pin: true,
                animation: scrubTween, // El Trigger únicamente dicta el % del progreso al Tween, no toca tu mousewheel
                scrub: 1,
            })

            // Botones Next / Prev (Conducen y afectan directamente a la ventana para mantener la perfecta simetría entre texto, card y botón sin atascos)
            if (nextBtnRef.current) {
                nextBtnRef.current.onclick = () => {
                    const pixelsPerCard = totalScrollDistance / (SOLUCIONES.length - 1)
                    let newScroll = Math.min(trigger.end, window.scrollY + pixelsPerCard)
                    window.scrollTo({ top: newScroll, behavior: 'smooth' })
                }
            }
            if (prevBtnRef.current) {
                prevBtnRef.current.onclick = () => {
                    const pixelsPerCard = totalScrollDistance / (SOLUCIONES.length - 1)
                    let newScroll = Math.max(trigger.start, window.scrollY - pixelsPerCard)
                    window.scrollTo({ top: newScroll, behavior: 'smooth' })
                }
            }

            // Animación sutil en las flechas (llamativas e intuitivas)
            const arrowBtns = [prevBtnRef.current, nextBtnRef.current].filter(
                Boolean,
            ) as HTMLButtonElement[]
            arrowBtns.forEach((btn, idx) => {
                gsap.fromTo(
                    btn,
                    { y: 0 },
                    {
                        y: idx === 0 ? -4 : -6,
                        duration: 1.6,
                        repeat: -1,
                        yoyo: true,
                        ease: 'sine.inOut',
                        delay: idx * 0.15,
                    },
                )
                const icon = btn.querySelector('svg')
                if (icon) {
                    gsap.fromTo(
                        icon,
                        { scale: 1, opacity: 0.9 },
                        {
                            scale: 1.08,
                            opacity: 1,
                            duration: 1.6,
                            repeat: -1,
                            yoyo: true,
                            ease: 'sine.inOut',
                            delay: idx * 0.15,
                        },
                    )
                }
            })
        }, sectionRef)
        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={sectionRef}
            className="relative w-full h-screen bg-transparent overflow-hidden"
        >
            {/* Sin overlay: deja ver AmbientBackground */}
            <div className="absolute inset-0 pointer-events-none" />

            <div className="max-w-[1800px] h-full mx-auto px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-2 relative gap-10 lg:gap-16 items-center">
                {/* ── LADO IZQUIERDO: DETALLES DE LA SOLUCIÓN ── */}
                <div className="order-2 lg:order-1 h-[45vh] lg:h-full flex flex-col justify-end lg:justify-center relative z-20 pt-8 md:pt-10 lg:pt-14">
                    <div className="mb-8 lg:mb-10 pr-4">
                        <p className="uppercase font-extrabold font-nunito text-base md:text-xl tracking-[0.5em] bg-linear-to-r from-[#0ACE9E] to-[#079ACD] bg-clip-text text-transparent">
                            Soluciones
                        </p>
                        <h2 className="text-4xl md:text-5xl font-extrabold font-nunito tracking-tight text-slate-800 dark:text-zinc-100 leading-tight mt-3">
                            Soluciones que transforman
                        </h2>
                    </div>

                    <div className="relative w-full h-[42vh] md:h-[52vh] lg:h-[62vh]">
                        {SOLUCIONES.map((sol, i) => (
                            <div
                                key={`left-${sol.id}`}
                                className={`left-card-content left-card-content-${i} absolute inset-0 flex flex-col justify-start gap-2 will-change-transform opacity-0 invisible`}
                            >
                                <div className="flex items-center mb-2 lg:mb-3">
                                    <span
                                        className="mr-3 inline-block h-2.5 w-2.5 rounded-full"
                                        style={{
                                            backgroundColor: sol.color,
                                            boxShadow: `0 0 12px ${sol.color}80`,
                                        }}
                                    />
                                    <h3 className="text-xl md:text-3xl font-extrabold font-nunito tracking-tight text-slate-800 dark:text-zinc-100 opacity-90">
                                        {sol.title}
                                    </h3>
                                </div>

                                <p
                                    className={`text-sm md:text-lg lg:text-xl text-slate-500 dark:text-zinc-400 font-medium leading-relaxed ${sol.features?.length ? 'mb-2' : 'mb-1'} max-w-xl`}
                                >
                                    {sol.desc}
                                </p>

                                {sol.features && sol.features.length > 0 && (
                                    <div className="hidden md:flex flex-col gap-2.5 mb-2 max-w-xl">
                                        {sol.features.map((feature, idx) => (
                                            <div key={idx} className="flex gap-4">
                                                <div
                                                    className="mt-1 flex-shrink-0"
                                                    style={{ color: sol.color }}
                                                >
                                                    <svg
                                                        className="w-5 h-5"
                                                        fill="none"
                                                        viewBox="0 0 24 24"
                                                        stroke="currentColor"
                                                    >
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            strokeWidth={3}
                                                            d="M5 13l4 4L19 7"
                                                        />
                                                    </svg>
                                                </div>
                                                <p className="text-sm lg:text-base text-slate-500 dark:text-zinc-400">
                                                    <span className="font-bold text-slate-700 dark:text-zinc-300">
                                                        {feature.title}:{' '}
                                                    </span>
                                                    {feature.desc}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {/* BOTON EN LACE */}
                                <div
                                    className={`inline-flex items-center gap-3 font-bold text-xs lg:text-sm tracking-wider uppercase cursor-pointer w-max ${sol.features?.length ? 'mt-1' : 'mt-0'} group/btn`}
                                    style={{ color: sol.color }}
                                >
                                    <span className="relative overflow-hidden">
                                        {sol.action || 'Deseo saber más'}
                                        <span className="absolute left-0 bottom-0 w-full h-px bg-current translate-x-[-100%] group-hover/btn:translate-x-0 transition-transform duration-500" />
                                    </span>
                                    <div className="w-8 h-8 rounded-full border border-current flex items-center justify-center transition-transform duration-500 group-hover/btn:translate-x-2">
                                        <svg
                                            className="w-4 h-4 ml-0.5"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2.5}
                                                d="M9 5l7 7-7 7"
                                            />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ── LADO DERECHO: BARAJA DE CARTAS ESTILO CODEPEN EXACTO ── */}
                <div className="order-1 lg:order-2 relative w-full h-[50vh] lg:h-full flex flex-col items-center justify-center overflow-hidden">
                    {/* Contenedor centralizado para las cartas miniatura expandidas */}
                    <div className="relative w-[15rem] h-[22rem] md:w-[17rem] md:h-[25rem] mt-[-3rem] md:mt-0">
                        <ul className="cards-wrapper absolute inset-0 list-none p-0 m-0 z-10 flex justify-center items-center">
                            {DOM_CARDS.map((sol, i) => (
                                <li
                                    key={`deck-${i}`}
                                    className="deck-card-item absolute inset-0 w-full h-full opacity-0 invisible"
                                    style={{ filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.4))' }}
                                >
                                    <div
                                        className="group w-full h-full flex flex-col items-center px-6 py-6 transition-all duration-500 overflow-hidden relative"
                                        style={{
                                            clipPath: `polygon(
                                                0 24px, 2px 10px, 10px 2px, 24px 0, 
                                                calc(100% - 24px) 0, calc(100% - 10px) 2px, calc(100% - 2px) 10px, 100% 24px, 
                                                
                                                100% calc(100% - 80px),
                                                calc(100% - 4px) calc(100% - 66px), calc(100% - 14px) calc(100% - 60px), calc(100% - 26px) calc(100% - 58px),
                                                
                                                calc(100% - 70px) calc(100% - 58px),
                                                calc(100% - 84px) calc(100% - 56px), calc(100% - 94px) calc(100% - 50px), calc(100% - 98px) calc(100% - 38px),
                                                
                                                calc(100% - 98px) calc(100% - 20px),
                                                calc(100% - 100px) calc(100% - 10px), calc(100% - 108px) calc(100% - 2px), calc(100% - 120px) 100%,
                                                
                                                24px 100%, 10px calc(100% - 2px), 2px calc(100% - 10px), 0 calc(100% - 24px)
                                            )`,
                                            backgroundColor: '#0d2238',
                                            backgroundImage:
                                                'linear-gradient(160deg, #10263c 0%, #06101c 100%)',
                                        }}
                                    >
                                        {/* Header Logo simulando DigyBot */}
                                        <div className="flex w-full items-center justify-center gap-2 mb-8 mt-1 lg:mt-3">
                                            <div className="relative w-8 h-8 flex items-center justify-center drop-shadow-md shrink-0">
                                                <div className="absolute top-0 right-0 w-[18px] h-[18px] rounded-sm bg-[#3B82F6]" />
                                                <div
                                                    className="absolute bottom-0 left-0 w-[22px] h-[22px] rounded-bl-xl rounded-tr-lg rounded-tl-sm rounded-br-md opacity-90"
                                                    style={{ backgroundColor: sol.color }}
                                                />
                                            </div>
                                            <span className="text-2xl md:text-[1.65rem] font-bold font-nunito tracking-normal text-white">
                                                {sol.title}
                                            </span>
                                        </div>

                                        {/* Avatar circular con el icono/robot y gradiente */}
                                        <div className="relative w-[7.5rem] h-[7.5rem] md:w-[8.5rem] md:h-[8.5rem] rounded-full mt-2 mb-8 shrink-0 flex items-center justify-center">
                                            <div
                                                className="absolute inset-0 rounded-full opacity-[0.85]"
                                                style={{
                                                    background: `linear-gradient(135deg, #A7F3D0 0%, ${sol.color} 100%)`,
                                                }}
                                            />
                                            <div className="absolute inset-[3px] rounded-full bg-[#E2E8F0] opacity-30 shadow-inner" />
                                            <img
                                                src={sol.img}
                                                alt={sol.title}
                                                className="relative z-10 w-[75%] h-[75%] object-contain drop-shadow-[0_8px_15px_rgba(0,0,0,0.3)] transform group-hover:scale-[1.07] transition-transform duration-500 ease-out"
                                                draggable={false}
                                            />
                                        </div>

                                        {/* Botón flotante inferior izquierdo (angosto horizontalmente) */}
                                        <div className="absolute bottom-5 left-5 flex">
                                            <button
                                                className="px-2.5 py-1.5 md:px-[0.8rem] md:py-[0.45rem] rounded-full font-extrabold text-[9px] md:text-[10px] uppercase tracking-wider text-[#041221] shadow-[0_8px_20px_rgba(0,0,0,0.3)] transition-transform duration-300 hover:scale-105 active:scale-95 whitespace-nowrap"
                                                style={{
                                                    background: `linear-gradient(110deg, #67E8F9 0%, ${sol.color} 100%)`,
                                                }}
                                            >
                                                {sol.action || 'Deseo saber más'}
                                            </button>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Botones Acciones (Flechas Izq / Der) a los bordes */}
                    <div className="absolute top-1/2 -translate-y-1/2 w-full flex items-center justify-between px-2 md:px-8 lg:px-12 z-20 pointer-events-none">
                        <button
                            ref={prevBtnRef}
                            className="pointer-events-auto w-11 h-11 lg:w-14 lg:h-14 rounded-full border border-slate-300 dark:border-zinc-700 bg-white/90 dark:bg-zinc-900/80 shadow-[0_8px_20px_rgba(0,0,0,0.2)] lg:shadow-[0_10px_30px_rgba(0,0,0,0.2)] backdrop-blur flex flex-col items-center justify-center text-slate-700 dark:text-zinc-200 hover:border-transparent hover:bg-gradient-to-r hover:from-[#0ACE3C] hover:to-[#079ACD] hover:text-white transition-all duration-300 ease-out active:scale-95"
                            aria-label="Anterior"
                        >
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2.5}
                                    d="M15 19l-7-7 7-7"
                                />
                            </svg>
                        </button>
                        <button
                            ref={nextBtnRef}
                            className="pointer-events-auto w-11 h-11 lg:w-14 lg:h-14 rounded-full border border-slate-300 dark:border-zinc-700 bg-white/90 dark:bg-zinc-900/80 shadow-[0_8px_20px_rgba(0,0,0,0.2)] lg:shadow-[0_10px_30px_rgba(0,0,0,0.2)] backdrop-blur flex flex-col items-center justify-center text-slate-700 dark:text-zinc-200 hover:border-transparent hover:bg-gradient-to-r hover:from-[#0ACE3C] hover:to-[#079ACD] hover:text-white transition-all duration-300 ease-out active:scale-95"
                            aria-label="Siguiente"
                        >
                            <svg
                                className="w-6 h-6 ml-0.5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2.5}
                                    d="M9 5l7 7-7 7"
                                />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}
