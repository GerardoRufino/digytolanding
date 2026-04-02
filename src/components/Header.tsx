'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { usePathname } from 'next/navigation'
import gsap from 'gsap'
import { Moon, Sun, Globe, Menu, X, MessageCircle } from 'lucide-react'
import { useTheme } from 'next-themes'
import Image from 'next/image'
import Link from 'next/link'
import { translations, type LanguageCode } from '@/lib/translations'

const navLinksData = [
    { translationKey: 'home', href: '/' },
    { translationKey: 'about', href: '/nosotros' },
    { translationKey: 'solutions', href: '/soluciones' },
    { translationKey: 'cases', href: '/casos-de-exito' },
] as const

const languages = [
    { code: 'es', name: 'ES' },
    { code: 'en', name: 'EN' },
] as const

export function Header() {
    const { theme, setTheme } = useTheme()
    const pathname = usePathname()
    const [mounted, setMounted] = useState(false)
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [currentLang, setCurrentLang] = useState<LanguageCode>('es')

    // Obtenemos los textos según el idioma actual
    const t = translations[currentLang]

    // Reconstruimos los navItems con las traducciones
    const navItems = navLinksData.map((item) => ({
        name: t.nav[item.translationKey],
        href: item.href,
    }))

    // Determina el índice activo según la URL actual
    const getActiveIndex = useCallback((path: string) => {
        const idx = navItems.findIndex((item) =>
            item.href === '/' ? path === '/' : path.startsWith(item.href),
        )
        return idx === -1 ? 0 : idx
    }, [])

    const [activeNav, setActiveNav] = useState(() =>
        getActiveIndex(typeof window !== 'undefined' ? window.location.pathname : '/'),
    )

    const logoRef = useRef<HTMLDivElement>(null)
    const navContainerRef = useRef<HTMLDivElement>(null)
    const navItemsRef = useRef<(HTMLAnchorElement | null)[]>([])
    const rightPanelRef = useRef<HTMLDivElement>(null)
    const mobileMenuRef = useRef<HTMLDivElement>(null)
    const cursorBlobRef = useRef<HTMLDivElement>(null)
    const orbitalRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        setMounted(true)
    }, [])

    // Sincroniza activeNav cuando cambia la ruta (navegación client-side)
    useEffect(() => {
        setActiveNav(getActiveIndex(pathname))
    }, [pathname, getActiveIndex])

    // Animaciones con GSAP al montar el componente
    useEffect(() => {
        if (!mounted) return

        const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

        tl.fromTo(logoRef.current, { scale: 0, rotate: -180 }, { scale: 1, rotate: 0, duration: 1 })

        tl.fromTo(
            navItemsRef.current,
            {
                y: (i) => (i % 2 === 0 ? -80 : 80),
                opacity: 0,
                scale: 0.5,
            },
            {
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 0.8,
                stagger: 0.12,
                ease: 'elastic.out(1, 0.5)',
            },
            '-=0.5',
        )

        tl.fromTo(
            rightPanelRef.current,
            { x: 100, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.8, ease: 'back.out(1.7)' },
            '-=0.6',
        )

        gsap.to(orbitalRef.current, {
            rotate: 360,
            duration: 20,
            repeat: -1,
            ease: 'none',
        })
    }, [mounted])

    useEffect(() => {
        if (!mounted || typeof window === 'undefined') return

        const handleMouseMove = (e: MouseEvent) => {
            if (cursorBlobRef.current) {
                gsap.to(cursorBlobRef.current, {
                    x: e.clientX,
                    y: e.clientY,
                    duration: 1,
                    ease: 'power3.out',
                })
            }
        }

        window.addEventListener('mousemove', handleMouseMove)
        return () => window.removeEventListener('mousemove', handleMouseMove)
    }, [mounted])

    const handleNavHover = useCallback(
        (index: number, isEntering: boolean) => {
            const el = navItemsRef.current[index]
            if (!el) return

            if (isEntering) {
                gsap.to(el, {
                    scale: 1.15,
                    duration: 0.4,
                    ease: 'elastic.out(1, 0.5)',
                })
                gsap.to(el.querySelector('.nav-dot'), {
                    scale: 1,
                    opacity: 1,
                    duration: 0.3,
                })
            } else {
                gsap.to(el, {
                    scale: 1,
                    duration: 0.4,
                    ease: 'elastic.out(1, 0.5)',
                })
                if (activeNav !== index) {
                    gsap.to(el.querySelector('.nav-dot'), {
                        scale: 0,
                        opacity: 0,
                        duration: 0.3,
                    })
                }
            }
        },
        [activeNav],
    )

    const handleNavClick = (index: number) => {
        setActiveNav(index)

        // Animate all dots
        navItemsRef.current.forEach((el, i) => {
            if (el) {
                gsap.to(el.querySelector('.nav-dot'), {
                    scale: i === index ? 1 : 0,
                    opacity: i === index ? 1 : 0,
                    duration: 0.3,
                })
            }
        })
    }

    // Mobile menu animation
    const toggleMenu = () => {
        if (!mobileMenuRef.current) return

        if (!isMenuOpen) {
            setIsMenuOpen(true)

            gsap.fromTo(
                mobileMenuRef.current,
                {
                    opacity: 0,
                    scale: 0.8,
                },
                {
                    opacity: 1,
                    scale: 1,
                    duration: 0.5,
                    ease: 'back.out(1.7)',
                },
            )

            gsap.fromTo(
                '.mobile-item',
                {
                    x: -50,
                    opacity: 0,
                    rotate: -10,
                },
                {
                    x: 0,
                    opacity: 1,
                    rotate: 0,
                    duration: 0.6,
                    stagger: 0.08,
                    delay: 0.2,
                    ease: 'power3.out',
                },
            )
        } else {
            gsap.to(mobileMenuRef.current, {
                opacity: 0,
                scale: 0.8,
                duration: 0.4,
                ease: 'power3.in',
                onComplete: () => setIsMenuOpen(false),
            })
        }
    }

    const toggleTheme = () => {
        const newTheme = theme === 'dark' ? 'light' : 'dark'
        setTheme(newTheme)

        // Ripple effect
        gsap.fromTo(
            '.theme-ripple',
            { scale: 0, opacity: 0.5 },
            { scale: 3, opacity: 0, duration: 0.6, ease: 'power2.out' },
        )
    }

    const cycleLang = () => {
        const currentIndex = languages.findIndex((l) => l.code === currentLang)
        const nextIndex = (currentIndex + 1) % languages.length
        setCurrentLang(languages[nextIndex].code)
    }

    if (!mounted) return null

    return (
        <>
            {/* Cursor blob*/}
            <div
                ref={cursorBlobRef}
                className="fixed w-40 h-40 rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2 z-0 opacity-20 blur-3xl hidden lg:block"
                style={{
                    background: 'linear-gradient(135deg, #0ACE3C 0%, #079ACD 100%)',
                }}
            />

            {/* diseño de bg del logo*/}
            <div ref={logoRef} className="fixed top-4 left-4 md:top-6 md:left-6 z-50">
                <div className="relative group cursor-pointer">
                    <div ref={orbitalRef} className="absolute -inset-3 md:-inset-4">
                        <div
                            className="absolute top-0 left-1/2 w-2 h-2 md:w-3 md:h-3 rounded-full -translate-x-1/2 -translate-y-1/2"
                            style={{ background: '#0ACE3C' }}
                        />
                        <div
                            className="absolute bottom-0 left-1/2 w-1.5 h-1.5 md:w-2 md:h-2 rounded-full -translate-x-1/2 translate-y-1/2"
                            style={{ background: '#079ACD' }}
                        />
                    </div>

                    {/* Logo*/}
                    <div
                        className="relative w-12 h-12 md:w-16 md:h-16 flex items-center justify-center transition-transform duration-500 group-hover:scale-110"
                        style={{
                            background: 'linear-gradient(135deg, #0ACE3C 0%, #079ACD 100%)',
                            borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%',
                            animation: 'blob 8s ease-in-out infinite',
                        }}
                    >
                        <Image
                            src="/logo.png"
                            alt="Logo"
                            width={32}
                            height={32}
                            className="w-8 h-8 md:w-10 md:h-10 object-contain z-10"
                        />
                    </div>

                    <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-60 transition-opacity duration-500 blur-xl -z-10"
                        style={{
                            background: 'linear-gradient(135deg, #0ACE3C 0%, #079ACD 100%)',
                            borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%',
                        }}
                    />
                </div>
            </div>

            <div
                ref={navContainerRef}
                className="fixed top-4 md:top-6 left-1/2 -translate-x-1/2 z-50 hidden lg:block"
            >
                <nav className="flex items-center gap-2">
                    {navItems.map((item, index) => (
                        <Link
                            key={item.name}
                            ref={(el) => {
                                navItemsRef.current[index] = el
                            }}
                            href={item.href}
                            onClick={() => handleNavClick(index)}
                            onMouseEnter={() => handleNavHover(index, true)}
                            onMouseLeave={() => handleNavHover(index, false)}
                            className="relative px-5 py-3 text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
                            style={{
                                background:
                                    activeNav === index
                                        ? 'linear-gradient(135deg, rgba(10, 206, 60, 0.15) 0%, rgba(7, 154, 205, 0.15) 100%)'
                                        : 'rgba(255,255,255,0.05)',
                                backdropFilter: 'blur(20px)',
                                borderRadius: '9999px',
                                border:
                                    activeNav === index
                                        ? '1px solid rgba(10, 206, 60, 0.3)'
                                        : '1px solid rgba(255,255,255,0.1)',
                            }}
                        >
                            <span className="relative z-10">{item.name}</span>

                            <span
                                className="nav-dot absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full"
                                style={{
                                    background: 'linear-gradient(135deg, #0ACE3C 0%, #079ACD 100%)',
                                    transform: `translateX(-50%) scale(${activeNav === index ? 1 : 0})`,
                                    opacity: activeNav === index ? 1 : 0,
                                }}
                            />
                        </Link>
                    ))}
                </nav>
            </div>

            <div
                ref={rightPanelRef}
                className="fixed top-4 right-4 md:top-6 md:right-6 z-50 flex items-center gap-2 md:gap-3"
            >
                <button
                    onClick={cycleLang}
                    className="hidden md:flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-foreground/80 hover:text-foreground transition-all hover:scale-105"
                    style={{
                        background: 'rgba(255,255,255,0.05)',
                        backdropFilter: 'blur(20px)',
                        borderRadius: '9999px',
                        border: '1px solid rgba(255,255,255,0.1)',
                    }}
                >
                    <Globe className="w-4 h-4" />
                    <span className="uppercase">{currentLang}</span>
                </button>
                <button
                    onClick={toggleTheme}
                    className="relative p-3 md:p-3.5 transition-all hover:scale-110 overflow-hidden"
                    style={{
                        background:
                            theme === 'dark'
                                ? 'linear-gradient(135deg, rgba(7, 154, 205, 0.2) 0%, rgba(7, 154, 205, 0.1) 100%)'
                                : 'linear-gradient(135deg, rgba(10, 206, 60, 0.2) 0%, rgba(10, 206, 60, 0.1) 100%)',
                        backdropFilter: 'blur(20px)',
                        borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
                        border: `1px solid ${theme === 'dark' ? 'rgba(7, 154, 205, 0.3)' : 'rgba(10, 206, 60, 0.3)'}`,
                    }}
                    aria-label="Toggle theme"
                >
                    <div
                        className="theme-ripple absolute inset-0 rounded-full"
                        style={{
                            background: theme === 'dark' ? '#0ACE3C' : '#079ACD',
                        }}
                    />

                    <div className="relative w-5 h-5">
                        <Sun
                            className={`absolute inset-0 w-full h-full transition-all duration-500 ${
                                theme === 'dark'
                                    ? 'rotate-90 scale-0 opacity-0'
                                    : 'rotate-0 scale-100 opacity-100'
                            }`}
                            style={{ color: '#0ACE3C' }}
                        />
                        <Moon
                            className={`absolute inset-0 w-full h-full transition-all duration-500 ${
                                theme === 'dark'
                                    ? 'rotate-0 scale-100 opacity-100'
                                    : '-rotate-90 scale-0 opacity-0'
                            }`}
                            style={{ color: '#079ACD' }}
                        />
                    </div>
                </button>

                <a
                    href="#contacto"
                    className="hidden md:flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white transition-all hover:scale-105 hover:shadow-2xl group"
                    style={{
                        background: 'linear-gradient(135deg, #0ACE3C 0%, #079ACD 100%)',
                        borderRadius: '20px 50px 50px 20px',
                        boxShadow: '0 10px 40px -10px rgba(10, 206, 60, 0.5)',
                    }}
                >
                    <MessageCircle className="w-4 h-4 transition-transform group-hover:rotate-12" />
                    <span>{t.actions.contact}</span>
                </a>

                {/* Menu en movil */}
                <button
                    onClick={toggleMenu}
                    className="lg:hidden p-3 transition-all hover:scale-110"
                    style={{
                        background: isMenuOpen
                            ? 'linear-gradient(135deg, #0ACE3C 0%, #079ACD 100%)'
                            : 'rgba(255,255,255,0.05)',
                        backdropFilter: 'blur(20px)',
                        borderRadius: '40% 60% 60% 40% / 60% 40% 60% 40%',
                        border: isMenuOpen ? 'none' : '1px solid rgba(255,255,255,0.1)',
                    }}
                    aria-label="Toggle menu"
                >
                    <div className="relative w-5 h-5">
                        <Menu
                            className={`absolute inset-0 w-full h-full transition-all duration-300 ${
                                isMenuOpen
                                    ? 'rotate-90 scale-0 opacity-0'
                                    : 'rotate-0 scale-100 opacity-100'
                            }`}
                            style={{ color: isMenuOpen ? 'white' : 'currentColor' }}
                        />
                        <X
                            className={`absolute inset-0 w-full h-full transition-all duration-300 ${
                                isMenuOpen
                                    ? 'rotate-0 scale-100 opacity-100'
                                    : '-rotate-90 scale-0 opacity-0'
                            }`}
                            style={{ color: 'white' }}
                        />
                    </div>
                </button>
            </div>

            {isMenuOpen && (
                <div
                    ref={mobileMenuRef}
                    className="fixed inset-0 z-40 lg:hidden flex flex-col items-center justify-center overflow-hidden"
                    style={{
                        background:
                            'linear-gradient(180deg, rgba(10, 206, 60, 0.05) 0%, rgba(7, 154, 205, 0.05) 100%)',
                        backdropFilter: 'blur(40px)',
                    }}
                >
                    {/* Decorative blobs */}
                    <div
                        className="absolute top-20 left-10 w-32 h-32 rounded-full opacity-20 blur-2xl"
                        style={{ background: '#0ACE3C' }}
                    />
                    <div
                        className="absolute bottom-32 right-10 w-40 h-40 rounded-full opacity-20 blur-2xl"
                        style={{ background: '#079ACD' }}
                    />
                    <div
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full opacity-10 blur-3xl"
                        style={{ background: 'linear-gradient(135deg, #0ACE3C 0%, #079ACD 100%)' }}
                    />

                    <nav className="relative flex flex-col items-center gap-4 w-full px-8">
                        {navItems.map((item, index) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="mobile-item w-full max-w-xs text-center py-4 px-8 text-xl font-bold text-foreground transition-all hover:scale-105"
                                style={{
                                    background:
                                        activeNav === index
                                            ? 'linear-gradient(135deg, rgba(10, 206, 60, 0.2) 0%, rgba(7, 154, 205, 0.2) 100%)'
                                            : 'rgba(255,255,255,0.03)',
                                    borderRadius:
                                        index % 2 === 0
                                            ? '30px 60px 60px 30px'
                                            : '60px 30px 30px 60px',
                                    border:
                                        activeNav === index
                                            ? '2px solid rgba(10, 206, 60, 0.3)'
                                            : '1px solid rgba(255,255,255,0.1)',
                                }}
                                onClick={() => {
                                    handleNavClick(index)
                                    toggleMenu()
                                }}
                            >
                                {item.name}
                            </Link>
                        ))}

                        {/* Mobile actions */}
                        <div className="mobile-item flex items-center gap-4 mt-8">
                            <button
                                onClick={cycleLang}
                                className="flex items-center gap-2 px-5 py-3 text-foreground/80 hover:text-foreground transition-all hover:scale-105"
                                style={{
                                    background: 'rgba(255,255,255,0.05)',
                                    backdropFilter: 'blur(20px)',
                                    borderRadius: '9999px',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                }}
                            >
                                <Globe className="w-5 h-5" />
                                <span className="uppercase font-medium">{currentLang}</span>
                            </button>

                            <button
                                onClick={toggleTheme}
                                className="p-3.5 transition-all hover:scale-110"
                                style={{
                                    background:
                                        theme === 'dark'
                                            ? 'rgba(7, 154, 205, 0.2)'
                                            : 'rgba(10, 206, 60, 0.2)',
                                    borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
                                    border: `1px solid ${theme === 'dark' ? 'rgba(7, 154, 205, 0.3)' : 'rgba(10, 206, 60, 0.3)'}`,
                                }}
                            >
                                {theme === 'dark' ? (
                                    <Moon className="w-5 h-5" style={{ color: '#079ACD' }} />
                                ) : (
                                    <Sun className="w-5 h-5" style={{ color: '#0ACE3C' }} />
                                )}
                            </button>
                        </div>

                        <a
                            href="#contacto"
                            className="mobile-item mt-4 px-8 py-4 text-lg font-semibold text-white transition-all hover:scale-105"
                            style={{
                                background: 'linear-gradient(135deg, #0ACE3C 0%, #079ACD 100%)',
                                borderRadius: '20px 50px 50px 20px',
                                boxShadow: '0 10px 40px -10px rgba(10, 206, 60, 0.5)',
                            }}
                            onClick={toggleMenu}
                        >
                            <MessageCircle className="w-5 h-5 inline-block mr-2" />
                            {t.actions.contact}
                        </a>
                    </nav>
                </div>
            )}

            <style jsx global>{`
                @keyframes blob {
                    0%,
                    100% {
                        border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
                    }
                    50% {
                        border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%;
                    }
                }
            `}</style>
        </>
    )
}
