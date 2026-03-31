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
        imgWidth: 373,
        imgHeight: 313,
        topOffset: '-3rem',
        imgClasses: 'w-52 h-52 object-cover object-top rounded-lg',
    },
    {
        id: 'angel',
        name: 'Angel de Jesus',
        role: 'IT Manager',
        imgSrc: '/img/nosotros/team/angel.png',
        imgWidth: 281,
        imgHeight: 313,
        topOffset: '3rem',
        imgClasses: 'w-50 object-cover rounded-lg',
    },
    {
        id: 'felipe',
        name: 'Felipe Ramírez',
        role: 'CEO / CTO',
        imgSrc: '/img/nosotros/team/felipe.png',
        imgWidth: 301,
        imgHeight: 319,
        topOffset: '-3rem',
        imgClasses: 'w-51 object-cover rounded-lg',
    },
    {
        id: 'miguel',
        name: 'Miguel Angel Vera',
        role: 'Head of Engineering',
        imgSrc: '/img/nosotros/team/miguel.png',
        imgWidth: 310,
        imgHeight: 313,
        topOffset: '3rem',
        imgClasses: 'w-52 h-52 object-cover object-top rounded-lg',
    },
    {
        id: 'vania',
        name: 'Vania Lidia Torres',
        role: 'Sales Manager',
        imgSrc: '/img/nosotros/team/vania.png',
        imgWidth: 275,
        imgHeight: 319,
        topOffset: '-3rem',
        imgClasses: 'w-45 h-52 object-cover rounded-lg',
    },
]

const memberDescriptions = {
    adriana: {
        title: 'Directora Financiera',
        desc: 'Con una mente <strong>analítica brillante</strong> y excepcional destreza estratégica, Adriana lidera nuestra planificación financiera. Su impecable atención al detalle y capacidad para anticipar escenarios son el pilar de nuestra solidez. Gracias a su visión experta, garantiza el crecimiento y éxito a largo plazo de cada proyecto.',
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
        title: 'Directora de Ventas',
        desc: 'Estratega comercial por <strong>excelencia</strong> y líder orientada a resultados. Vania dirige nuestras ventas con una habilidad inigualable para identificar oportunidades y cerrar acuerdos clave. Su enfoque persuasivo y empatía aseguran no solo el cumplimiento de nuestras metas, sino la fidelidad y el éxito a largo plazo de nuestros clientes.',
    },
}

export default function AnimatedTeamSection() {
    const containerRef = useRef<HTMLElement>(null)
    const textContainerRef = useRef<HTMLDivElement>(null)
    const panelWrapperRef = useRef<HTMLDivElement>(null)

    useLayoutEffect(() => {
        if (!containerRef.current) return

        let ctx = gsap.context(() => {
            const q = gsap.utils.selector(containerRef)

            const gridItems = gsap.utils.toArray(q('.grid-item')) as HTMLElement[]
            const introDiv = (q('.team-intro')[0] as HTMLElement | undefined) ?? null
            const textPanel = textContainerRef.current

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    // Evita que el pin “se meta” debajo del navbar y que parezca un brinco
                    // cuando el usuario entra a la sección con un pequeño scroll.
                    start: 'top top',
                    end: '+=5000', // Duración para que dé tiempo de bajar y subir a cada uno
                    pin: true,
                    pinSpacing: true,
                    pinReparent: true,
                    scrub: 1,
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                },
            })

            // 1. El título desaparece y el Grid principal se desplaza hacia la parte SUPERIOR
            // sin salir de la pantalla, dejando espacio abajo para la imagen y el texto.
            if (introDiv) {
                tl.to(introDiv, { opacity: 0, scale: 0.95, duration: 1 })
            }
            // Subimos el bloque "pegado" 40px extra
            tl.to(
                '.team-grid-container',
                { y: () => `-${Math.round(window.innerHeight * 0.29 + 75)}px`, duration: 1 },
                '<',
            )
            tl.to(textPanel, { opacity: 1, duration: 0.5 })

            // A partir de aquí, el grid siempre queda visible arriba.
            // Bajamos en protagonismo todos, y luego destacamos al activo.
            tl.to(gridItems, { opacity: 0.4, scale: 0.55, marginTop: 0, duration: 0.5 }, '<')

            // 2. Orden de presentación solicitado
            const sequence = ['adriana', 'vania', 'angel', 'miguel', 'felipe']

            const setText = (memberId: string) => {
                const descData = (memberDescriptions as any)[memberId]
                const memberData = teamGrid.find((m) => m.id === memberId)
                if (!textPanel || !descData) return

                textPanel.innerHTML = `
                    <div class="flex flex-col justify-center h-full">
                        <p class="text-3xl md:text-4xl font-extrabold text-slate-800 dark:text-zinc-100 font-nunito leading-tight">
                            ${memberData?.name ?? ''}
                        </p>
                        <p class="text-2xl md:text-3xl font-black font-nunito text-[#03B3DE] mb-3">
                            ${descData.title}
                        </p>
                        <p class="text-lg md:text-xl text-slate-600 dark:text-zinc-400 leading-relaxed">
                            ${descData.desc}
                        </p>
                    </div>
                `
            }

            const shadow = 'drop-shadow(0 20px 13px rgb(0 0 0 / 0.15))'
            const noShadow = 'drop-shadow(0 0 0 rgb(0 0 0 / 0))'
            const getX = (id: string): string | number => {
                if (id === 'adriana' || id === 'vania') return '0'
                if (id === 'angel') {
                    // Calcular el offset exacto para que el centro de Angel
                    // quede alineado con el centro de Adriana (columna 1)
                    const adrianaEl = document.querySelector<HTMLElement>('.grid-adriana')
                    const angelEl = document.querySelector<HTMLElement>('.grid-angel')
                    if (adrianaEl && angelEl) {
                        const aRect = adrianaEl.getBoundingClientRect()
                        const ngRect = angelEl.getBoundingClientRect()
                        return aRect.left + aRect.width / 2 - (ngRect.left + ngRect.width / 2)
                    }
                    return -200
                }
                if (id === 'miguel') {
                    // Calcular el offset exacto para que el centro de Miguel
                    // quede alineado con el centro de Vania (columna 5)
                    const vaniaEl = document.querySelector<HTMLElement>('.grid-vania')
                    const miguelEl = document.querySelector<HTMLElement>('.grid-miguel')
                    if (vaniaEl && miguelEl) {
                        const vRect = vaniaEl.getBoundingClientRect()
                        const mRect = miguelEl.getBoundingClientRect()
                        return vRect.left + vRect.width / 2 - (mRect.left + mRect.width / 2)
                    }
                    return 200
                }
                return '-20vw'
            }
            const getLabelEl = (id: string) => document.querySelector(`.grid-${id} .grid-label`)

            const firstId = sequence[0]
            const firstEl = document.querySelector(`.grid-${firstId}`)

            // Primer miembro entra (queda destacado a la izquierda)
            tl.call(() => setText(firstId))
            tl.to(getLabelEl(firstId), { opacity: 0, duration: 0.3 }, '<')
            tl.to(firstEl, {
                y: '40vh',
                x: getX(firstId),
                scale: 1.4,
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
                    tl.to(getLabelEl(nextId), { opacity: 0, duration: 0.3 }, swapLabel)
                    tl.to(
                        currentEl,
                        {
                            y: 0,
                            x: 0,
                            scale: 0.55,
                            opacity: 0.4,
                            zIndex: 1,
                            filter: noShadow,
                            duration: 1,
                        },
                        swapLabel,
                    )
                    tl.to(getLabelEl(currentId), { opacity: 1, duration: 0.3 }, swapLabel)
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
                            x: '-20vw',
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
                    tl.to(getLabelEl(nextId), { opacity: 0, duration: 0.3 }, swapLabel)
                    tl.call(
                        () => {
                            setText(nextId)
                            if (panelWrapperRef.current && textContainerRef.current) {
                                if (nextId === 'vania' || nextId === 'miguel') {
                                    gsap.set(panelWrapperRef.current, {
                                        left: '20%',
                                        right: 'auto',
                                        width: '49%',
                                    })
                                    gsap.set(textContainerRef.current, { width: '100%' })
                                } else if (currentId === 'vania' || currentId === 'miguel') {
                                    gsap.set(panelWrapperRef.current, {
                                        clearProps: 'left,right,width',
                                    })
                                    gsap.set(textContainerRef.current, { clearProps: 'width' })
                                }
                            }
                        },
                        [],
                        `${swapLabel}+=0.25`,
                    )
                    tl.to(textPanel, { opacity: 1, duration: 0.25 }, `${swapLabel}+=0.25`)

                    // Solape: current sube al grid (estado base) y next baja al centro (destacado)
                    tl.to(
                        currentEl,
                        {
                            y: 0,
                            x: 0,
                            scale: 0.55,
                            opacity: 0.4,
                            zIndex: 1,
                            filter: noShadow,
                            duration: 1,
                        },
                        swapLabel,
                    )
                    tl.to(getLabelEl(currentId), { opacity: 1, duration: 0.3 }, swapLabel)
                    tl.to(
                        nextEl,
                        {
                            y: '38vh',
                            x: getX(nextId),
                            scale: 1.4,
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
                x: 0,
                scale: 0.55,
                opacity: 0.4,
                zIndex: 1,
                filter: noShadow,
                duration: 1,
            })
            tl.to(getLabelEl(lastId), { opacity: 1, duration: 0.3 }, '<')

            // Salida final global
            tl.to(gridItems, { opacity: 1, scale: 1, y: 0, x: 0, filter: noShadow, duration: 0.7 })
            gridItems.forEach((item, idx) => {
                tl.to(item, { marginTop: teamGrid[idx]?.topOffset ?? 0, duration: 0.7 }, '<')
            })
            tl.to('.team-grid-container', { y: '0vh', duration: 1 })
            tl.to(textPanel, { opacity: 0, duration: 0.5 }, '<')
            if (introDiv) {
                tl.to(introDiv, { opacity: 1, scale: 1, duration: 1 }, '<')
            }
        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={containerRef}
            className="relative w-full h-screen flex flex-col items-center pt-[5vh]"
        >
            {/* TEXTO INTRODUCTORIO (Se difuminará, pero al terminar recuperará su lugar) */}
            <div className="absolute -top-10.5 flex flex-col items-center w-full z-10 pointer-events-none px-6">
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
            <div className="team-grid-container w-full max-w-7xl relative z-20 flex flex-col justify-center items-center pointer-events-auto mt-[14vh] md:mt-[18vh]">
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
                                width={member.imgWidth}
                                height={member.imgHeight}
                                decoding="async"
                                className={member.imgClasses}
                            />
                            <div className="text-center mt-4 grid-label">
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

            {/* CONTENEDOR DEL TEXTO DETALLADO (aparece a la derecha de la imagen, o izquierda para Vania) */}
            <div
                ref={panelWrapperRef}
                className="absolute top-[21%] left-[32%] right-[4%] flex items-start z-10 pointer-events-none"
            >
                <div
                    ref={textContainerRef}
                    className="w-8/12 text-justify opacity-0 p-6 rounded-3xl font-nunito"
                ></div>
            </div>
        </section>
    )
}
