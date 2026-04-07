'use client'

import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function AmbientBackground() {
    const cursorRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        // Para evitar salto inicial, posicionamos el glow en el centro de la pantalla
        gsap.set(cursorRef.current, {
            x: window.innerWidth / 2 - 400,
            y: window.innerHeight / 2 - 400,
        })

        const handleMouseMove = (e: MouseEvent) => {
            gsap.to(cursorRef.current, {
                x: e.clientX - 400,
                y: e.clientY - 400,
                duration: 2.2,
                ease: 'power3.out',
            })
        }

        // Adaptar color basado en scroll position para más dinámismo
        const handleScroll = () => {
            const scrolled = window.scrollY / (document.body.scrollHeight - window.innerHeight)
            // Ajustar glow opacity / color scale base scroll
            gsap.to(cursorRef.current, {
                rotation: scrolled * 360, // Gira sutilmente el glow conforme bajas
                duration: 0.5,
            })
        }

        window.addEventListener('mousemove', handleMouseMove)
        window.addEventListener('scroll', handleScroll)
        return () => {
            window.removeEventListener('mousemove', handleMouseMove)
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])

    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-white dark:bg-zinc-950">
            {/* Background radial glow que sigue al cursor */}
            <div
                ref={cursorRef}
                className="absolute w-[800px] h-[800px] rounded-full blur-[160px] opacity-[0.14] dark:opacity-[0.25] will-change-transform"
                style={{
                    background:
                        'conic-gradient(from 180deg at 50% 50%, #0ACE3C 0deg, #079ACD 180deg, #0ACE9E 360deg)',
                    top: 0,
                    left: 0,
                }}
            />
            {/* Ambient static meshes */}
            <div className="absolute top-0 left-0 w-full h-[50vh] bg-gradient-to-b from-white/20 to-transparent dark:from-black/40 z-0" />
            <div className="absolute bottom-0 left-0 w-full h-[30vh] bg-gradient-to-t from-white/20 to-transparent dark:from-black/40 z-0" />
        </div>
    )
}
