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
        role: 'Director de TI',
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
        role: 'Director de Ingeniería',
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
        title: 'Director de TI',
        desc: 'Con una visión técnica de vanguardia y excepcional destreza digital, Angel lidera nuestra infraestructura de TI. Su capacidad para optimizar sistemas complejos y garantizar la máxima seguridad impulsa la eficiencia y el crecimiento tecnológico de todos nuestros proyectos.',
    },
    felipe: {
        title: 'Director Ejecutivo<br>Director de Tecnología',
        desc: '<strong>Creador de Digyto</strong> y guía de nuestra visión. Felipe fusiona su amor por la tecnología con un profundo sentido de propósito empresarial. Su talento para construir soluciones digitales excepcionales y su liderazgo cercano impulsan a nuestro equipo a alcanzar la excelencia, tanto humana como técnica.',
        align: 'center',
    },
    miguel: {
        title: 'Director de Ingeniería',
        desc: 'Maestro de la arquitectura digital y líder nato en desarrollo. Miguel dirige nuestra ingeniería con una habilidad extraordinaria para crear productos robustos y eficientes. Su enfoque inquebrantable en la excelencia técnica y las mejores prácticas asegura que cada una de nuestras soluciones tecnológicas supere los más altos estándares de la industria.',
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
                    start: 'top top',
                    end: '+=5000',
                    pin: true,
                    pinSpacing: true,
                    pinReparent: true,
                    scrub: 1,
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                },
            })

            if (introDiv) {
                tl.to(introDiv, { opacity: 0, scale: 0.95, duration: 1 })
            }
            tl.to(
                '.team-grid-container',
                { y: () => `-${Math.round(window.innerHeight * 0.29 + 75)}px`, duration: 1 },
                '<',
            )
            tl.to(textPanel, { opacity: 1, duration: 0.5 })
            tl.to(gridItems, { opacity: 0.4, scale: 0.55, marginTop: 0, duration: 0.5 }, '<')

            const sequence = ['adriana', 'vania', 'angel', 'miguel', 'felipe']

            const setText = (memberId: string) => {
                const descData = (memberDescriptions as any)[memberId]
                const memberData = teamGrid.find((m) => m.id === memberId)
                if (!textPanel || !descData) return

                const align = (descData as any).align ?? 'justify'
                textPanel.innerHTML = `
                    <div class="flex flex-col justify-center h-full text-${align}">
                        <p class="text-3xl md:text-4xl font-extrabold text-[#0D1B3E] dark:text-zinc-100 font-nunito leading-tight">
                            ${memberData?.name ?? ''}
                        </p>
                        <p class="text-xl md:text-2xl font-black font-nunito text-[#03B3DE] mb-3">
                            ${descData.title}
                        </p>
                        <p class="text-xl md:text-2xl text-slate-600 dark:text-zinc-400 leading-relaxed">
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

            const updateTextAndPanel = (showingId: string, hidingId: string) => {
                setText(showingId)
                if (!panelWrapperRef.current || !textContainerRef.current) return
                if (showingId === 'vania' || showingId === 'miguel') {
                    gsap.set(panelWrapperRef.current, { left: '20%', right: 'auto', width: '49%' })
                    gsap.set(textContainerRef.current, { width: '100%' })
                } else if (showingId === 'felipe') {
                    gsap.set(panelWrapperRef.current, { left: '29%', right: '29%', width: 'auto' })
                    gsap.set(textContainerRef.current, { width: '100%' })
                } else if (hidingId === 'vania' || hidingId === 'miguel' || hidingId === 'felipe') {
                    gsap.set(panelWrapperRef.current, { clearProps: 'left,right,width' })
                    gsap.set(textContainerRef.current, { clearProps: 'width' })
                }
            }

            const firstId = sequence[0]
            const firstEl = document.querySelector(`.grid-${firstId}`)

            tl.to(
                {},
                {
                    duration: 0.001,
                    onStart: () => setText(firstId),
                    onReverseComplete: () => {
                        if (textPanel) textPanel.innerHTML = ''
                    },
                },
            )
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

            for (let i = 0; i < sequence.length - 1; i++) {
                const currentId = sequence[i]
                const nextId = sequence[i + 1]
                const currentEl = document.querySelector(`.grid-${currentId}`)
                const nextEl = document.querySelector(`.grid-${nextId}`)
                const swapLabel = `swap-${currentId}-to-${nextId}`
                tl.add(swapLabel)

                const noCross = currentId === 'miguel' && nextId === 'felipe'
                if (noCross) {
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
                    tl.to(
                        {},
                        {
                            duration: 0.001,
                            onStart: () => updateTextAndPanel(nextId, currentId),
                            onReverseComplete: () => updateTextAndPanel(currentId, nextId),
                        },
                        `${swapLabel}+=1`,
                    )
                    tl.to(textPanel, { opacity: 1, duration: 0.25 }, `${swapLabel}+=1`)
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
                            y: '10vh',
                            x: 0,
                            scale: 1.35,
                            opacity: 1,
                            zIndex: 20,
                            filter: shadow,
                            duration: 1,
                        },
                        `${swapLabel}+=1`,
                    )
                } else {
                    tl.to(textPanel, { opacity: 0, duration: 0.25 }, swapLabel)
                    tl.to(getLabelEl(nextId), { opacity: 0, duration: 0.3 }, swapLabel)
                    tl.to(
                        {},
                        {
                            duration: 0.001,
                            onStart: () => updateTextAndPanel(nextId, currentId),
                            onReverseComplete: () => updateTextAndPanel(currentId, nextId),
                        },
                        `${swapLabel}+=0.25`,
                    )
                    tl.to(textPanel, { opacity: 1, duration: 0.25 }, `${swapLabel}+=0.25`)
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

            const lastId = sequence[sequence.length - 1]
            const lastEl = document.querySelector(`.grid-${lastId}`)
            tl.to(textPanel, { opacity: 0, duration: 0.4 })
            tl.to(
                lastEl,
                {
                    y: 0,
                    x: 0,
                    scale: 0.55,
                    opacity: 0.4,
                    zIndex: 1,
                    filter: noShadow,
                    duration: 1,
                },
                '<',
            )
            tl.to(getLabelEl(lastId), { opacity: 1, duration: 0.3 }, '<')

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
            <div className="absolute -top-10.5 flex flex-col items-center w-full z-10 pointer-events-none px-6">
                <div className="team-intro flex flex-col w-full text-center mx-auto max-w-5xl">
                    <p className="uppercase font-extrabold font-nunito text-xl tracking-[0.5em] bg-linear-to-r from-[#0ACE9E] to-[#079ACD] bg-clip-text text-transparent">
                        Nuestro Equipo
                    </p>
                    <h1 className="text-5xl md:text-6xl font-extrabold text-[#0D1B3E] dark:text-zinc-100 mb-4 font-nunito">
                        El talento detrás de la innovación
                    </h1>
                    <p className="text-2xl md:text-3xl text-slate-900 dark:text-zinc-400 text-center font-nunito mt-8 mb-12">
                        El <b className="underline">éxito</b> de nuestras soluciones tecnológicas
                        está respaldado por un equipo de expertos y fundamentado en principios
                        sólidos.
                    </p>
                </div>
            </div>

            <div className="team-grid-container w-full max-w-7xl relative z-20 flex flex-col justify-center items-center pointer-events-auto mt-[14vh] md:mt-[18vh]">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 items-center w-full px-8">
                    {teamGrid.map((member) => (
                        <div
                            key={`grid-${member.id}`}
                            className={`grid-item grid-${member.id} flex flex-col items-center justify-center relative will-change-transform`}
                            style={{
                                marginTop: member.topOffset,
                                transformOrigin: 'center center',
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
                                <p className="text-xl font-bold font-nunito text-[#0D1B3E] dark:text-zinc-100">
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
