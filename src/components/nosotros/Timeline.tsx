'use client'

import React, { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// ─── TYPES ───────────────────────────────────────────────────────────────────

type EventItem = {
    kind: 'event'
    id: string
    position: 'top' | 'bottom'
    date: string
    label: string
    logo?: string
    logoAlt?: string
    description: string
}

type SectionLabel = {
    kind: 'label'
    id: string
    text: string
}

export type TimelineItem = EventItem | SectionLabel

// ─── DATA ────────────────────────────────────────────────────────────────────
// Add / remove items here to update the timeline

const timelineItems: TimelineItem[] = [
    {
        kind: 'event',
        id: 'origen',
        position: 'top',
        date: 'ENERO, 2020',
        label: 'EL ORIGEN DE UNA VISIÓN',
        logo: '/img/nosotros/timeline/digyto.png',
        logoAlt: 'Digyto',
        description:
            'Nacemos con un propósito claro: crear soluciones tecnológicas que impulsen el éxito de tu empresa.',
    },
    {
        kind: 'event',
        id: 'digybot',
        position: 'bottom',
        date: 'ENERO, 2020',
        label: 'EL SALTO A LA IA',
        logo: '/img/nosotros/timeline/digybot.png',
        logoAlt: 'DigyBot',
        description:
            'Revolucionamos la interacción digital con la llegada de Digybot. Una solución de vanguardia diseñada para automatizar procesos y elevar la experiencia del cliente a través de inteligencia estratégica.',
    },
    {
        kind: 'label',
        id: 'primeros-pasos',
        text: 'NUESTROS PRIMEROS PASOS',
    },
    {
        kind: 'event',
        id: 'aws',
        position: 'bottom',
        date: 'ENERO, 2020',
        label: 'EXCELENCIA VALIDADA',
        logo: '/img/nosotros/timeline/aws.png',
        logoAlt: 'AWS Partner Network',
        description:
            'Fortalecemos nuestra autoridad en el sector al convertirnos en Partners oficiales. Este logro valida nuestra capacidad técnica y el compromiso con los estándares más altos de la industria tecnológica.',
    },
    {
        kind: 'event',
        id: 'bepensa',
        position: 'top',
        date: 'ENERO, 2020',
        label: 'ALIANZAS DE GRAN IMPACTO',
        logo: '/img/nosotros/timeline/bepensa.png',
        logoAlt: 'Bepensa',
        description:
            'Alcanzamos un hito clave en nuestra trayectoria al firmar una alianza con Bepensa. Este paso consolida nuestra posición como un aliado tecnológico de confianza para los líderes más importantes del sector industrial.',
    },
]

// ─── COMPONENT ───────────────────────────────────────────────────────────────

export default function Timeline() {
    const sectionRef = useRef<HTMLElement>(null)
    const trackRef = useRef<HTMLDivElement>(null)

    useLayoutEffect(() => {
        if (!sectionRef.current || !trackRef.current) return

        const ctx = gsap.context(() => {
            const track = trackRef.current!

            gsap.to(track, {
                x: () => -(track.scrollWidth - window.innerWidth),
                ease: 'none',
                scrollTrigger: {
                    id: 'timeline-scroll',
                    trigger: sectionRef.current,
                    start: 'top top',
                    end: () => `+=${track.scrollWidth - window.innerWidth}`,
                    pin: true,
                    pinSpacing: true,
                    scrub: 1,
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                },
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={sectionRef}
            className="relative w-full h-screen overflow-hidden bg-white dark:bg-zinc-900"
        >
            {/* Fixed gradient center line */}
            <div
                className="absolute top-1/2 left-0 w-full h-[2px] -translate-y-1/2 pointer-events-none z-0"
                style={{
                    background:
                        'linear-gradient(to right, transparent 0%, #0ACE9E 10%, #079ACD 90%, transparent 100%)',
                }}
            />

            {/* Scrolling track */}
            <div
                ref={trackRef}
                className="absolute top-0 left-0 h-full flex items-stretch will-change-transform"
                style={{ width: 'max-content' }}
            >
                {/* Leading padding */}
                <div className="w-32 shrink-0" />

                {timelineItems.map((item) => {
                    // ── Section label ─────────────────────────────────────
                    if (item.kind === 'label') {
                        return (
                            <div
                                key={item.id}
                                className="relative flex items-center justify-center shrink-0 mx-10"
                            >
                                <div className="flex items-center gap-3">
                                    <div
                                        className="h-px w-20"
                                        style={{
                                            background:
                                                'linear-gradient(to right, transparent, #0ACE9E)',
                                        }}
                                    />
                                    <span className="text-[11px] font-extrabold font-nunito tracking-[0.25em] text-[#0ACE9E] whitespace-nowrap border border-[#0ACE9E] rounded-full px-5 py-2">
                                        {item.text}
                                    </span>
                                    <div
                                        className="h-px w-20"
                                        style={{
                                            background:
                                                'linear-gradient(to left, transparent, #079ACD)',
                                        }}
                                    />
                                </div>
                            </div>
                        )
                    }

                    // ── Event card ────────────────────────────────────────
                    const isTop = item.position === 'top'
                    const dotColor = isTop ? '#0ACE9E' : '#079ACD'

                    return (
                        <div
                            key={item.id}
                            className="relative flex flex-col items-center shrink-0 w-72 mx-8 h-full"
                        >
                            {isTop ? (
                                <>
                                    {/* Content – top half */}
                                    <div
                                        className="tl-event-card flex flex-col justify-end flex-1 pb-5 w-full"
                                        data-pos="top"
                                    >
                                        <p className="text-[10px] font-bold font-nunito text-slate-400 uppercase tracking-widest mb-2">
                                            {item.date}&nbsp;|&nbsp;{item.label}
                                        </p>
                                        {item.logo && (
                                            <img
                                                src={item.logo}
                                                alt={item.logoAlt}
                                                className="h-10 object-contain mb-3 self-start"
                                            />
                                        )}
                                        <p className="text-sm text-slate-600 dark:text-zinc-400 font-nunito leading-relaxed text-justify">
                                            {item.description}
                                        </p>
                                    </div>

                                    {/* Connector → dot */}
                                    <div className="flex flex-col items-center shrink-0">
                                        <div
                                            className="w-px h-10"
                                            style={{
                                                background: `linear-gradient(to bottom, transparent, ${dotColor})`,
                                            }}
                                        />
                                        <div
                                            className="w-3.5 h-3.5 rounded-full ring-2 ring-white dark:ring-zinc-900 z-10"
                                            style={{ backgroundColor: dotColor }}
                                        />
                                    </div>

                                    {/* Empty – bottom half */}
                                    <div className="flex-1" />
                                </>
                            ) : (
                                <>
                                    {/* Empty – top half */}
                                    <div className="flex-1" />

                                    {/* Dot → connector */}
                                    <div className="flex flex-col items-center shrink-0">
                                        <div
                                            className="w-3.5 h-3.5 rounded-full ring-2 ring-white dark:ring-zinc-900 z-10"
                                            style={{ backgroundColor: dotColor }}
                                        />
                                        <div
                                            className="w-px h-10"
                                            style={{
                                                background: `linear-gradient(to bottom, ${dotColor}, transparent)`,
                                            }}
                                        />
                                    </div>

                                    {/* Content – bottom half */}
                                    <div
                                        className="tl-event-card flex flex-col justify-start flex-1 pt-5 w-full"
                                        data-pos="bottom"
                                    >
                                        <p className="text-[10px] font-bold font-nunito text-slate-400 uppercase tracking-widest mb-2">
                                            {item.date}&nbsp;|&nbsp;{item.label}
                                        </p>
                                        {item.logo && (
                                            <img
                                                src={item.logo}
                                                alt={item.logoAlt}
                                                className="h-10 object-contain mb-3 self-start"
                                            />
                                        )}
                                        <p className="text-sm text-slate-600 dark:text-zinc-400 font-nunito leading-relaxed text-justify">
                                            {item.description}
                                        </p>
                                    </div>
                                </>
                            )}
                        </div>
                    )
                })}

                {/* Trailing padding */}
                <div className="w-32 shrink-0" />
            </div>
        </section>
    )
}
