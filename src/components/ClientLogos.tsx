'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const LOGOS = [
    'italika.png',
    'banco_azteca.png',
    'bepensa.png',
    'genesis.png',
    'preccs.png',
    'zero.png',
    'elektra.png',
    'genesispii.png',
    'ameboutique.png',
    'adamantine.png',
    'mdy.png',
    'pueta_corttez.png',
    'dalton.png',
    'banreservas.png',
    'tvazteca.png',
    'atc.png',
] as const

const SIZE_MAP: Record<string, { width: number; height: number }> = {
    'italika.png': { width: 197, height: 85 },
    'banco_azteca.png': { width: 197, height: 100 },
    'bepensa.png': { width: 160, height: 100 },
    'genesis.png': { width: 150, height: 100 },
    'preccs.png': { width: 140, height: 85 },
    'elektra.png': { width: 180, height: 85 },
    'genesispii.png': { width: 190, height: 85 },
    'ameboutique.png': { width: 170, height: 85 },
    'adamantine.png': { width: 180, height: 85 },
    'mdy.png': { width: 130, height: 85 },
    'pueta_corttez.png': { width: 250, height: 115 },
    'dalton.png': { width: 170, height: 85 },
    'banreservas.png': { width: 180, height: 85 },
    'tvazteca.png': { width: 250, height: 130 },
    'atc.png': { width: 180, height: 110 },
    'zero.png': { width: 110, height: 53 },
}

const DEFAULT_SIZE = { width: 128, height: 48 }

/** Fisher-Yates shuffle */
function shuffle<T>(arr: T[]): T[] {
    const a = [...arr]
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[a[i], a[j]] = [a[j], a[i]]
    }
    return a
}

export default function ClientLogos() {
    const wrapperRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const imgs = Array.from(wrapperRef.current?.querySelectorAll<HTMLImageElement>('img') ?? [])
        if (!imgs.length) return
        gsap.set(imgs, { scale: 1, filter: 'brightness(0) invert(0.45)' })
        function pulseCycle() {
            const order = shuffle(imgs)
            const tl = gsap.timeline({
                onComplete: pulseCycle,
            })

            order.forEach((img) => {
                tl.to(
                    img,
                    {
                        scale: 1.25,
                        filter: 'brightness(0) invert(0.45)',
                        duration: 1.2,
                        ease: 'power2.out',
                        yoyo: true,
                        repeat: 1,
                        repeatDelay: 1.5,
                    },
                    '>', // empieza cuando el anterior termina
                )
            })
        }

        pulseCycle()

        return () => {
            gsap.killTweensOf(imgs)
        }
    }, [])

    return (
        <div ref={wrapperRef} className="flex flex-wrap justify-center items-center gap-8">
            {LOGOS.map((logo) => {
                const size = SIZE_MAP[logo] ?? DEFAULT_SIZE
                return (
                    <div
                        key={logo}
                        className="flex items-center justify-center"
                        style={{ width: size.width, height: size.height }}
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={`/img/nosotros/clientes/${encodeURIComponent(logo)}`}
                            alt={logo.replace(/\.[^.]+$/, '')}
                            className="max-w-full max-h-full object-contain py-1"
                            style={{ filter: 'brightness(0) invert(0.45)' }}
                        />
                    </div>
                )
            })}
        </div>
    )
}
