'use client'

import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const CLIENT_LOGOS = [
    { name: 'Adamantine', src: '/img/nosotros/clientes/adamantine.png' },
    { name: 'Ame Boutique', src: '/img/nosotros/clientes/ameboutique.png' },
    { name: 'ATC', src: '/img/nosotros/clientes/atc.png' },
    { name: 'Banco Azteca', src: '/img/nosotros/clientes/banco_azteca.png' },
    { name: 'Banreservas', src: '/img/nosotros/clientes/banreservas.png' },
    { name: 'Bepensa', src: '/img/nosotros/clientes/bepensa.png' },
    { name: 'Dalton', src: '/img/nosotros/clientes/dalton.png' },
    { name: 'Elektra', src: '/img/nosotros/clientes/elektra.png' },
    { name: 'Genesis', src: '/img/nosotros/clientes/genesis.png' },
    { name: 'Genesis PII', src: '/img/nosotros/clientes/genesispii.png' },
    { name: 'Italika', src: '/img/nosotros/clientes/italika.png' },
    { name: 'MDY', src: '/img/nosotros/clientes/mdy.png' },
    { name: 'Preccs', src: '/img/nosotros/clientes/preccs.png' },
    { name: 'Puerta Cortez', src: '/img/nosotros/clientes/pueta_corttez.png' },
    { name: 'TV Azteca', src: '/img/nosotros/clientes/tvazteca.png' },
    { name: 'Zero', src: '/img/nosotros/clientes/zero.png' },
]

export default function ClientsCarousel() {
    const containerRef = useRef<HTMLElement>(null)
    const sliderRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        let ctx = gsap.context(() => {
            const tl = gsap.to(sliderRef.current, {
                xPercent: -50,
                duration: 35,
                ease: 'none',
                repeat: -1,
            })
            tl.progress(0.5)

            // Listener global de Scroll para invertir dirección
            ScrollTrigger.create({
                trigger: document.documentElement,
                start: 0,
                end: 'max',
                onUpdate: (self) => {
                    const vel = self.getVelocity()
                    if (Math.abs(vel) < 10) return 

                    const direction = vel > 0 ? 1 : -1
                    const extraSpeed = Math.abs(vel) / 300

                    gsap.to(tl, {
                        timeScale: direction * (1 + extraSpeed),
                        duration: 0.2, // reaceleración
                        overwrite: true,
                        onComplete: () => {
                            gsap.to(tl, { timeScale: direction, duration: 0.8, ease: 'power2.out' })
                        },
                    })
                },
            })

            gsap.fromTo(
                '.carousel-fade-up',
                { opacity: 0, y: 30 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    stagger: 0.2,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: 'top 85%',
                    },
                },
            )
        }, containerRef)

        // Es crucial refrescar los scroll triggers después del montaje por PilaresSection
        setTimeout(() => {
            ScrollTrigger.refresh()
        }, 100)

        return () => ctx.revert()
    }, [])

    return (
        <section ref={containerRef} className="relative py-24 md:py-36 bg-transparent w-full">
            {/* Header */}
            <div className="carousel-fade-up text-center mb-16 md:mb-24 px-6 relative z-10">
                <p className="uppercase font-extrabold font-nunito text-base md:text-xl tracking-[0.5em] bg-linear-to-r from-[#0ACE9E] to-[#079ACD] bg-clip-text text-transparent mb-5">
                    Nuestra red
                </p>
                <h2 className="text-4xl md:text-5xl font-extrabold font-nunito tracking-tight text-slate-800 dark:text-zinc-100">
                    Empresas que confían en nosotros
                </h2>
            </div>

            {/* Track Container (Sin desvanecimiento en las orillas) */}
            <div className="relative w-full overflow-hidden">
                <div ref={sliderRef} className="flex flex-nowrap w-max will-change-transform">
                    {/* Duplicamos los items 2 veces para un loop de -50% perfecto */}
                    {[...Array(2)].map((_, blockIdx) => (
                        <div
                            key={blockIdx}
                            className="flex items-center justify-around shrink-0 min-w-max"
                        >
                            {CLIENT_LOGOS.map((client, i) => (
                                <div
                                    key={`${blockIdx}-${i}`}
                                    className="flex items-center justify-center shrink-0 w-[140px] h-[60px] md:w-[180px] md:h-[80px] lg:w-[220px] lg:h-[100px] mx-6 lg:mx-10"
                                >
                                    <img
                                        src={client.src}
                                        alt={client.name}
                                        className="w-full h-full object-contain filter grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                                        draggable={false}
                                    />
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
