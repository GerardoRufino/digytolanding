'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import styles from './InteractiveMap.module.css'

const MAP_POINTS = [
    {
        id: 1,
        x: 53.04,
        y: 38.44,
        image: 'https://picsum.photos/seed/digyto1/640/425',
        alt: 'Proyecto 1',
        below: false,
    },
    {
        id: 2,
        x: 50.21,
        y: 56.49,
        image: 'https://picsum.photos/seed/digyto2/640/425',
        alt: 'Proyecto 2',
        below: false,
    },
    {
        id: 3,
        x: 50.21,
        y: 25.51,
        image: 'https://picsum.photos/seed/digyto3/640/425',
        alt: 'Proyecto 3',
        below: true,
    },
    {
        id: 4,
        x: 44.63,
        y: 24.26,
        image: 'https://picsum.photos/seed/digyto4/640/425',
        alt: 'Proyecto 4',
        below: true,
    },
]

const VERTICAL_X = [139, 212, 285, 358, 431, 504, 577, 650, 723, 796, 869, 942, 1015, 1088]
const HORIZONTAL_Y = [154, 276, 398, 520, 642]

const PULSES: [number, number, number][] = [
    [650.45, 306.02, 7.95],
    [615.78, 449.76, 9.54],
    [615.78, 203.17, 9.62],
    [547.45, 193.17, 7.95],
    [554.26, 319.24, 9.54],
    [554.26, 353.84, 7.95],
    [878.91, 408.83, 9.54],
]

export default function InteractiveMap() {
    const mapRef = useRef<HTMLDivElement>(null)
    const innerRef = useRef<HTMLDivElement>(null)
    const holdersRef = useRef<(HTMLDivElement | null)[]>([])
    const isOpenRef = useRef(true)
    const toggleRef = useRef<HTMLButtonElement>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            const lines = mapRef.current!.querySelectorAll<SVGLineElement>('[data-draw]')
            lines.forEach((line, i) => {
                const length = line.getAttribute('y2') ? 700 : 1149
                gsap.set(line, { strokeDasharray: length, strokeDashoffset: length })
                gsap.to(line, {
                    strokeDashoffset: 0,
                    duration: 1.6,
                    delay: i * 0.05,
                    ease: 'power2.inOut',
                })
            })

            const pulses = mapRef.current!.querySelectorAll<SVGGElement>('[data-pulse]')
            pulses.forEach((g, i) => {
                gsap.to(g, {
                    scale: 2.8,
                    opacity: 0.15,
                    duration: 0.9 + i * 0.1,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut',
                    transformOrigin: '0px 0px',
                    delay: i * 0.3,
                })
            })

            holdersRef.current.forEach((h) => {
                if (h) gsap.set(h, { opacity: 0, y: 8 })
            })
        }, mapRef)

        return () => ctx.revert()
    }, [])

    const handleEnter = (i: number) => {
        const h = holdersRef.current[i]
        if (h) gsap.to(h, { opacity: 1, y: 0, duration: 0.3, ease: 'back.out(1.4)' })
    }

    const handleLeave = (i: number) => {
        const h = holdersRef.current[i]
        if (h) gsap.to(h, { opacity: 0, y: 8, duration: 0.22, ease: 'power2.in' })
    }

    const handleToggle = () => {
        const el = innerRef.current!

        if (isOpenRef.current) {
            gsap.to(el, { height: 0, duration: 0.5, ease: 'power3.inOut' })
            if (toggleRef.current) toggleRef.current.textContent = '+'
        } else {
            gsap.set(el, { height: 'auto' })
            const naturalHeight = el.offsetHeight
            gsap.set(el, { height: 0 })
            gsap.to(el, {
                height: naturalHeight,
                duration: 0.5,
                ease: 'power3.inOut',
                onComplete: () => {
                    gsap.set(el, { height: 'auto' })
                },
            })
            if (toggleRef.current) toggleRef.current.textContent = '✕'
        }

        isOpenRef.current = !isOpenRef.current
    }

    return (
        <div ref={mapRef} className={styles.map}>
            <div ref={innerRef} className={styles.mapInner}>
                <div className={styles.mapHero}>
                    {MAP_POINTS.map((pt, i) => (
                        <a
                            key={pt.id}
                            href="#"
                            className={`${styles.mapPoint}${pt.below ? ` ${styles.below}` : ''}`}
                            style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
                            onMouseEnter={() => handleEnter(i)}
                            onMouseLeave={() => handleLeave(i)}
                            onClick={(e) => e.preventDefault()}
                        >
                            <div className={styles.mapBall} />
                            <div
                                ref={(el) => {
                                    holdersRef.current[i] = el
                                }}
                                className={styles.mapHolder}
                            >
                                <img className={styles.mapImage} src={pt.image} alt={pt.alt} />
                            </div>
                        </a>
                    ))}

                    <svg
                        className={styles.mapRoads}
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 1226.52 796.25"
                        aria-hidden="true"
                    >
                        {VERTICAL_X.map((x, i) => (
                            <line
                                key={`v${i}`}
                                data-draw=""
                                y2="700"
                                transform={`translate(${x} 48)`}
                                fill="none"
                                stroke="#ffffff22"
                                strokeWidth="1"
                            />
                        ))}

                        {HORIZONTAL_Y.map((y, i) => (
                            <line
                                key={`h${i}`}
                                data-draw=""
                                x2="1149"
                                transform={`translate(39 ${y})`}
                                fill="none"
                                stroke="#ffffff22"
                                strokeWidth="1"
                            />
                        ))}

                        {PULSES.map(([cx, cy, r], i) => (
                            <g key={`p${i}`} data-pulse="" transform={`translate(${cx} ${cy})`}>
                                <circle r={r} fill="#ffba00" />
                            </g>
                        ))}
                    </svg>
                </div>
            </div>

            <button
                ref={toggleRef}
                className={styles.mapToggle}
                onClick={handleToggle}
                aria-label="Toggle map"
            >
                ✕
            </button>
        </div>
    )
}
