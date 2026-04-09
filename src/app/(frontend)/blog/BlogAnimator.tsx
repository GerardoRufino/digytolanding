'use client'

import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function BlogAnimator() {
    useLayoutEffect(() => {
        // Animación de entrada para el Hero
        const heroSection = document.querySelector('.blog-hero')
        if (heroSection) {
            gsap.fromTo(
                heroSection,
                { opacity: 0, y: 50 },
                { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
            )
        }

        // Animación en cascada (stagger) para las tarjetas de blog
        const cards = gsap.utils.toArray('.blog-card') as HTMLElement[]
        if (cards.length > 0) {
            gsap.fromTo(
                cards,
                { opacity: 0, y: 50 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.blog-grid',
                        start: 'top 85%',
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
