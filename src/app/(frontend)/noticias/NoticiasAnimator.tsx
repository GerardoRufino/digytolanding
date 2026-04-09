'use client'

import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function NoticiasAnimator() {
    useLayoutEffect(() => {
        const sections = gsap.utils.toArray('.gsap-animated-section') as HTMLElement[]

        sections.forEach((sec) => {
            gsap.fromTo(
                sec,
                { opacity: 0, y: 80 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1.2,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sec,
                        start: 'top 75%',
                        toggleActions: 'play none none reverse',
                    },
                },
            )
        })

        // Animación en cascada (stagger) para las tarjetas de noticias
        const cards = gsap.utils.toArray('.noticia-card') as HTMLElement[]
        if (cards.length > 0) {
            gsap.fromTo(
                cards,
                { opacity: 0, y: 50 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    stagger: 0.15,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.noticias-grid',
                        start: 'top 80%',
                        toggleActions: 'play none none reverse',
                    },
                },
            )
        }

        return () => {
            ScrollTrigger.killAll()
        }
    }, [])

    return null
}
