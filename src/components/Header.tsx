'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { usePathname } from 'next/navigation'
import gsap from 'gsap'
import { useTheme } from 'next-themes'
import Image from 'next/image'
import Link from 'next/link'
import ReactCountryFlag from 'react-country-flag'
import { translations, type LanguageCode } from '@/lib/translations'
import {
    Moon,
    Sun,
    Globe,
    Menu,
    X,
    MessageCircle,
    ChevronDown,
    Code,
    Briefcase,
    Users,
    BookOpen,
} from 'lucide-react'

const navLinksData = [
    { translationKey: 'home', href: '/' },
    {
        translationKey: 'solutions',
        href: '/soluciones',
        hasDropdown: true,
        subItems: [
            {
                nameKey: 'Software a Medida',
                href: '/soluciones#software',
                icon: Code,
                desc: 'Desarrollo escalable, seguro y personalizado',
            },
            {
                nameKey: 'Consultoría TI',
                href: '/soluciones#consultoria',
                icon: Briefcase,
                desc: 'Asesoría y arquitectura para tu crecimiento',
            },
        ],
    },
    { translationKey: 'services', href: '/servicios' },
    { translationKey: 'cases', href: '/casos-de-exito' },
    {
        translationKey: 'about',
        href: '/nosotros',
        hasDropdown: true,
        subItems: [
            {
                nameKey: 'El Equipo',
                href: '/nosotros#equipo',
                icon: Users,
                desc: 'Innovadores apasionados por la tecnología',
            },
            {
                nameKey: 'Nuestra Historia',
                href: '/nosotros#historia',
                icon: BookOpen,
                desc: 'Conoce nuestra visión, misión y evolución',
            },
        ],
    },
    { translationKey: 'careers', href: '/trabaja-con-nosotros' },
]

const languages = [
    { code: 'es', name: 'ES' },
    { code: 'en', name: 'EN' },
] as const

export function Header() {
    const { theme, setTheme } = useTheme()
    const pathname = usePathname()
    const [mounted, setMounted] = useState(false)
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [expandedMobileNav, setExpandedMobileNav] = useState<number | null>(null)
    const [isScrolled, setIsScrolled] = useState(false)
    const [currentLang, setCurrentLang] = useState<LanguageCode>('es')

    // Obtenemos los textos según el idioma actual
    const t = translations[currentLang]

    // Reconstruimos los navItems con las traducciones
    const navItems = navLinksData.map((item) => ({
        name: t.nav[item.translationKey as keyof typeof t.nav],
        href: item.href,
        hasDropdown: 'hasDropdown' in item ? item.hasDropdown : false,
        subItems: 'subItems' in item ? item.subItems : [],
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
    const navItemsRef = useRef<(HTMLDivElement | null)[]>([])
    const rightPanelRef = useRef<HTMLDivElement>(null)
    const mobileMenuRef = useRef<HTMLDivElement>(null)
    const mobileBackdropRef = useRef<HTMLDivElement>(null)
    const cursorBlobRef = useRef<HTMLDivElement>(null)
    const orbitalRef = useRef<HTMLDivElement>(null)
    const indicatorRef = useRef<HTMLDivElement>(null)

    // Sincroniza activeNav cuando cambia la ruta (navegación client-side)
    useEffect(() => {
        setActiveNav(getActiveIndex(pathname))
    }, [pathname, getActiveIndex])
    useEffect(() => {
        setMounted(true)
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const updateIndicatorUrl = useCallback((index: number) => {
        const el = navItemsRef.current[index]
        const indicator = indicatorRef.current
        if (!el || !indicator || !el.parentElement) return

        const span = el.querySelector('span') as HTMLElement

        // Using getBoundingClientRect ensures we get absolute values we can reliably subtract
        const navBounds = el.parentElement.getBoundingClientRect()
        const elBounds = span ? span.getBoundingClientRect() : el.getBoundingClientRect()

        gsap.to(indicator, {
            x: elBounds.left - navBounds.left,
            width: elBounds.width,
            duration: 0.4,
            ease: 'power3.out',
            opacity: 1,
        })
    }, [])

    // Update indicator whenever active nav changes or scroll state changes
    useEffect(() => {
        if (!mounted) return

        updateIndicatorUrl(activeNav)

        // El nav container tiene una transición de 600-700ms al hacer scroll.
        // Recalculamos la posición a la mitad y al final de esa transición.
        const timer1 = setTimeout(() => updateIndicatorUrl(activeNav), 350)
        const timer2 = setTimeout(() => updateIndicatorUrl(activeNav), 750)

        // also update on resize
        const handleResize = () => updateIndicatorUrl(activeNav)
        window.addEventListener('resize', handleResize)

        return () => {
            window.removeEventListener('resize', handleResize)
            clearTimeout(timer1)
            clearTimeout(timer2)
        }
    }, [activeNav, mounted, isScrolled, updateIndicatorUrl])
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
            if (isEntering) {
                updateIndicatorUrl(index)
            } else {
                updateIndicatorUrl(activeNav)
            }
        },
        [activeNav, updateIndicatorUrl],
    )

    const handleNavMouseLeave = () => {
        updateIndicatorUrl(activeNav)
    }

    const handleNavClick = (index: number) => {
        setActiveNav(index)
    }

    // Mobile menu animation
    const toggleMenu = () => {
        const menuEl = mobileMenuRef.current
        const backdropEl = mobileBackdropRef.current
        if (!menuEl || !backdropEl) return

        if (!isMenuOpen) {
            setIsMenuOpen(true)
            gsap.set(menuEl, { visibility: 'visible', pointerEvents: 'auto' })
            gsap.set(backdropEl, { visibility: 'visible', pointerEvents: 'auto' })

            gsap.fromTo(
                backdropEl,
                { opacity: 0 },
                { opacity: 1, duration: 0.4, ease: 'power2.out' },
            )

            gsap.fromTo(
                menuEl,
                { x: '100%', opacity: 0 },
                { x: '0%', opacity: 1, duration: 0.5, ease: 'power3.out' },
            )

            gsap.fromTo(
                '.mobile-item',
                { x: 30, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.4, stagger: 0.05, ease: 'power2.out', delay: 0.1 },
            )
        } else {
            setIsMenuOpen(false)
            gsap.to('.mobile-item', {
                x: 20,
                opacity: 0,
                duration: 0.2,
                stagger: 0.03,
                ease: 'power2.in',
            })
            gsap.to(backdropEl, {
                opacity: 0,
                duration: 0.3,
                ease: 'power2.in',
                delay: 0.1,
                onComplete: () => {
                    gsap.set(backdropEl, { visibility: 'hidden', pointerEvents: 'none' })
                },
            })
            gsap.to(menuEl, {
                x: '100%',
                opacity: 0,
                duration: 0.4,
                ease: 'power3.in',
                delay: 0.1,
                onComplete: () => {
                    gsap.set(menuEl, { visibility: 'hidden', pointerEvents: 'none' })
                },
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

        // Animación GSAP al cambiar el idioma
        gsap.fromTo(
            '.lang-flag',
            { rotateY: 180, scale: 0.5, opacity: 0 },
            { rotateY: 0, scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(2)' },
        )
        gsap.fromTo(
            '.lang-text',
            { y: 10, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out', delay: 0.1 },
        )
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

            <header
                className={`fixed top-0 left-0 w-full z-50 pointer-events-none transition-all duration-500 ease-out ${isScrolled ? 'pt-4' : 'pt-4 md:pt-6'}`}
            >
                <div
                    className={`mx-auto flex items-center justify-between transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-auto ${
                        isScrolled
                            ? 'max-w-[1400px] px-6 py-4 bg-white/10 dark:bg-black/20 backdrop-blur-2xl border border-white/20 dark:border-white/10 shadow-[0_8px_32px_rgba(7,154,205,0.15)] rounded-[2rem]'
                            : 'max-w-[100vw] px-6 sm:px-8 lg:px-12 py-4 bg-transparent border-transparent'
                    }`}
                >
                    {/* diseño de bg del logo*/}
                    <div ref={logoRef} className="relative z-50 flex-1 flex justify-start">
                        <div className="relative group cursor-pointer">
                            <div ref={orbitalRef} className="absolute -inset-3 md:-inset-4">
                                <div
                                    className="absolute top-0 left-1/2 w-2 h-2 md:w-3 md:h-3 rounded-full -translate-x-1/2 -translate-y-1/2"
                                    style={{
                                        background:
                                            'linear-gradient(135deg, #0ACE3C 0%, #079ACD 100%)',
                                    }}
                                />
                                <div
                                    className="absolute bottom-0 left-1/2 w-1.5 h-1.5 md:w-2 md:h-2 rounded-full -translate-x-1/2 translate-y-1/2"
                                    style={{
                                        background:
                                            'linear-gradient(135deg, #0ACE3C 0%, #079ACD 100%)',
                                    }}
                                />
                            </div>

                            {/* Logo*/}
                            <div
                                className="relative w-10 h-10 md:w-12 md:h-12 flex items-center justify-center transition-transform duration-500 group-hover:scale-110"
                                style={{
                                    background: 'linear-gradient(135deg, #0ACE3C 0%, #079ACD 100%)',
                                    borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%',
                                    animation: 'blob 8s ease-in-out infinite',
                                }}
                            >
                                <Image
                                    src="/logo.png"
                                    alt="Logo"
                                    width={28}
                                    height={28}
                                    className="w-6 h-6 md:w-8 md:h-8 object-contain z-10"
                                />
                            </div>

                            <div
                                className="absolute inset-0 opacity-0 group-hover:opacity-60 transition-opacity duration-500 blur-xl -z-10"
                                style={{
                                    background: '#079ACD',
                                    borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%',
                                }}
                            />
                        </div>
                    </div>

                    {/* Navbar Items (hidden in mobile) */}
                    <div
                        ref={navContainerRef}
                        className="hidden lg:flex flex-none justify-center items-center z-50 mx-4 xl:mx-8"
                    >
                        <nav
                            className={`relative flex items-center transition-all duration-[600ms] ease-out ${isScrolled ? 'gap-8 px-6 py-2' : 'gap-10 xl:gap-12 px-4'}`}
                            onMouseLeave={handleNavMouseLeave}
                        >
                            {/* The single trailing indicator */}
                            <div
                                ref={indicatorRef}
                                className="absolute bottom-0 h-[3px] rounded-full pointer-events-none"
                                style={{
                                    background: 'linear-gradient(135deg, #0ACE3C 0%, #079ACD 100%)',
                                    boxShadow: '0 0 10px rgba(7, 154, 205, 0.4)',
                                    left: 0,
                                    opacity: 0, // Gets animated to 1 on mount
                                    transformOrigin: 'left center',
                                }}
                            />

                            {navItems.map((item, index) => (
                                <div
                                    key={item.name}
                                    ref={(el) => {
                                        navItemsRef.current[index] = el
                                    }}
                                    className="group/nav relative flex flex-col justify-center"
                                    onMouseEnter={() => handleNavHover(index, true)}
                                >
                                    <Link
                                        href={item.href}
                                        onClick={() => handleNavClick(index)}
                                        className={`relative py-2 text-xs lg:text-sm font-bold uppercase tracking-widest transition-colors duration-300 ${
                                            activeNav === index
                                                ? 'text-slate-900 dark:text-white'
                                                : 'text-slate-500 dark:text-zinc-400 hover:text-slate-800 dark:hover:text-zinc-200'
                                        }`}
                                    >
                                        <span className="relative z-10 inline-flex items-center gap-1.5">
                                            {item.name}
                                            {item.hasDropdown && (
                                                <ChevronDown className="w-3.5 h-3.5 transition-transform duration-500 group-hover/nav:rotate-180" />
                                            )}
                                        </span>
                                    </Link>

                                    {item.hasDropdown &&
                                        item.subItems &&
                                        item.subItems.length > 0 && (
                                            <div className="absolute top-full left-0 pt-6 opacity-0 pointer-events-none group-hover/nav:opacity-100 group-hover/nav:pointer-events-auto transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] z-50 translate-y-3 group-hover/nav:translate-y-0">
                                                {/* Invisible bridge to prevent mouseleave when crossing the gap */}
                                                <div className="absolute top-0 left-0 w-full h-6 bg-transparent" />

                                                <div className="relative bg-white/95 dark:bg-[#0B1221]/95 backdrop-blur-3xl border border-white/60 dark:border-white/10 shadow-[0_30px_60px_rgba(7,154,205,0.15)] dark:shadow-[0_30px_60px_rgba(0,0,0,0.5)] rounded-3xl overflow-hidden min-w-[380px] p-4 flex flex-col gap-2 group-hover/nav:animate-in group-hover/nav:fade-in group-hover/nav:zoom-in-95 group-hover/nav:duration-500">
                                                    {item.subItems.map((sub, sIdx) => {
                                                        const IconComp = sub.icon as any
                                                        return (
                                                            <Link
                                                                key={sIdx}
                                                                href={sub.href}
                                                                className="group/subitem relative flex items-center justify-between p-4 rounded-2xl transition-all duration-300 hover:bg-slate-50 dark:hover:bg-white/5 hover:shadow-lg hover:shadow-black/5 dark:hover:shadow-[#079ACD]/5 overflow-hidden"
                                                            >
                                                                <div className="flex flex-col z-10">
                                                                    <span className="text-[17px] font-bold text-slate-800 dark:text-zinc-100 group-hover/subitem:text-[#079ACD] dark:group-hover/subitem:text-white transition-colors duration-300">
                                                                        {sub.nameKey}
                                                                    </span>
                                                                    <span className="text-[14px] font-medium text-slate-500 dark:text-zinc-400 mt-1 leading-snug group-hover/subitem:text-slate-600 dark:group-hover/subitem:text-zinc-300 transition-colors duration-300">
                                                                        {sub.desc}
                                                                    </span>
                                                                </div>
                                                                <div className="flex-none p-2 transition-transform duration-300 group-hover/subitem:translate-x-1 group-hover/subitem:scale-110">
                                                                    <IconComp className="w-6 h-6 text-[#079ACD] transition-colors duration-300" />
                                                                </div>
                                                                {/* Delicate gradient hover glow */}
                                                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#079ACD]/0 to-[#0ACE3C]/5 opacity-0 group-hover/subitem:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />
                                                            </Link>
                                                        )
                                                    })}
                                                </div>
                                            </div>
                                        )}
                                </div>
                            ))}
                        </nav>
                    </div>

                    {/* Right Panel Actions */}
                    <div
                        ref={rightPanelRef}
                        className="flex flex-1 items-center justify-end gap-3 md:gap-5 z-50 ml-auto"
                    >
                        <button
                            onClick={cycleLang}
                            className="group hidden md:flex items-center gap-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-[#079ACD] dark:hover:text-white transition-colors duration-300"
                        >
                            <div className="lang-flag flex items-center justify-center transition-transform duration-300 group-hover:scale-110 drop-shadow-sm">
                                {currentLang === 'es' ? (
                                    <ReactCountryFlag
                                        countryCode="MX"
                                        svg
                                        style={{
                                            width: '3em',
                                            height: '3em',
                                            objectFit: 'cover',
                                            borderRadius: '100%',
                                        }}
                                        title="MX"
                                    />
                                ) : (
                                    <ReactCountryFlag
                                        countryCode="US"
                                        svg
                                        style={{
                                            width: '3em',
                                            height: '3em',
                                            objectFit: 'cover',
                                            borderRadius: '100%',
                                        }}
                                        title="US"
                                    />
                                )}
                            </div>
                            <span className="lang-text uppercase font-bold tracking-wider">
                                {currentLang}
                            </span>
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
                            className="hidden md:flex items-center whitespace-nowrap gap-2 px-6 py-3 text-sm font-semibold text-white transition-all hover:scale-105 hover:shadow-2xl group"
                            style={{
                                background: 'linear-gradient(135deg, #0ACE3C 0%, #079ACD 100%)',
                                borderRadius: '20px 50px 50px 20px',
                                boxShadow: '0 10px 40px -10px rgba(10, 206, 60, 0.5)',
                            }}
                        >
                            <Image
                                src="/logos/whatsapp.svg"
                                alt="WhatsApp"
                                width={20}
                                height={20}
                                className="w-5 h-5 transition-transform group-hover:scale-110"
                                style={{ filter: 'brightness(0) invert(1)' }}
                            />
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
                </div>
            </header>

            {/* Mobile Menu Backdrop */}
            <div
                ref={mobileBackdropRef}
                className="fixed inset-0 z-40 lg:hidden bg-black/40 backdrop-blur-sm opacity-0 pointer-events-none invisible"
                onClick={toggleMenu}
            />

            {/* Mobile Menu Sidebar */}
            <div
                ref={mobileMenuRef}
                className="fixed top-0 right-0 bottom-0 w-[85vw] max-w-sm z-50 lg:hidden flex flex-col justify-start overflow-y-auto opacity-0 pointer-events-none invisible translate-x-full shadow-2xl rounded-l-[2rem]"
                style={{
                    background:
                        theme === 'dark' ? 'rgba(15, 23, 42, 0.98)' : 'rgba(255, 255, 255, 0.98)',
                    backdropFilter: 'blur(25px)',
                    WebkitBackdropFilter: 'blur(25px)',
                    borderLeft: `1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`,
                }}
            >
                {/* Decorative blobs for Sidebar */}
                <div
                    className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-20 blur-3xl pointer-events-none"
                    style={{ background: '#079ACD' }}
                />
                <div
                    className="absolute bottom-20 -left-10 w-40 h-40 rounded-full opacity-20 blur-3xl pointer-events-none"
                    style={{ background: '#0ACE3C' }}
                />

                {/* Close Button inside Sidebar */}
                <div className="flex justify-end p-6 border-b border-black/5 dark:border-white/5">
                    <button
                        onClick={toggleMenu}
                        className="p-3 transition-all hover:scale-110"
                        style={{
                            background: 'linear-gradient(135deg, #0ACE3C 0%, #079ACD 100%)',
                            borderRadius: '40% 60% 60% 40% / 60% 40% 60% 40%',
                        }}
                        aria-label="Close menu"
                    >
                        <X className="w-5 h-5 text-white" />
                    </button>
                </div>

                <nav className="relative flex flex-col items-start gap-4 w-full px-8 pt-8 pb-12 flex-1">
                    {navItems.map((item, index) => (
                        <div key={item.name} className="w-full">
                            {item.hasDropdown ? (
                                <button
                                    className="mobile-item relative w-full flex items-center justify-between text-left py-4 text-2xl font-bold uppercase tracking-widest transition-all text-[#0D1B3E] dark:text-zinc-100 hover:text-[#079ACD] border-b border-black/5 dark:border-white/5"
                                    onClick={() => {
                                        setExpandedMobileNav(
                                            expandedMobileNav === index ? null : index,
                                        )
                                    }}
                                >
                                    <span className="relative z-10">{item.name}</span>
                                    <ChevronDown
                                        className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${expandedMobileNav === index ? 'rotate-180 text-[#079ACD]' : ''}`}
                                    />
                                    <span
                                        className="absolute bottom-[-1px] left-0 h-[2px] transition-all duration-300 ease-out"
                                        style={{
                                            width: activeNav === index ? '100%' : '0',
                                            background:
                                                'linear-gradient(135deg, #0ACE3C 0%, #079ACD 100%)',
                                        }}
                                    />
                                </button>
                            ) : (
                                <Link
                                    href={item.href}
                                    className="mobile-item relative w-full flex items-center justify-between text-left py-4 text-2xl font-bold uppercase tracking-widest transition-all text-[#0D1B3E] dark:text-zinc-100 hover:text-[#079ACD] border-b border-black/5 dark:border-white/5"
                                    onClick={() => {
                                        handleNavClick(index)
                                        toggleMenu()
                                    }}
                                >
                                    <span className="relative z-10">{item.name}</span>
                                    <span
                                        className="absolute bottom-[-1px] left-0 h-[2px] transition-all duration-300 ease-out"
                                        style={{
                                            width: activeNav === index ? '100%' : '0',
                                            background:
                                                'linear-gradient(135deg, #0ACE3C 0%, #079ACD 100%)',
                                        }}
                                    />
                                </Link>
                            )}

                            {/* Mobile SubItems */}
                            {item.hasDropdown && item.subItems && item.subItems.length > 0 && (
                                <div
                                    className={`flex flex-col gap-4 overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                                        expandedMobileNav === index
                                            ? 'max-h-[500px] pt-4 pb-2 pl-5 border-l-[3px] border-slate-200 dark:border-white/10 ml-3.5 mt-2 opacity-100'
                                            : 'max-h-0 opacity-0 border-none m-0 p-0'
                                    }`}
                                >
                                    {item.subItems.map((sub, sIdx) => {
                                        const IconComp = sub.icon as any
                                        return (
                                            <Link
                                                key={sIdx}
                                                href={sub.href}
                                                onClick={() => {
                                                    toggleMenu()
                                                }}
                                                className="mobile-item flex items-center justify-between text-slate-600 dark:text-slate-400 hover:text-[#079ACD] dark:hover:text-white transition-all group/mobilesub"
                                            >
                                                <div className="flex flex-col">
                                                    <span className="text-[18px] font-bold text-[#0D1B3E] dark:text-zinc-200 group-hover/mobilesub:text-[#079ACD] transition-colors mb-1">
                                                        {sub.nameKey}
                                                    </span>
                                                    <span className="text-[13px] text-slate-500 font-medium leading-snug pr-4">
                                                        {sub.desc}
                                                    </span>
                                                </div>
                                                <div className="flex-none p-2.5 rounded-full bg-slate-100 dark:bg-white/5 text-slate-400 group-hover/mobilesub:bg-[#079ACD]/10 group-hover/mobilesub:text-[#079ACD] transition-colors">
                                                    <IconComp className="w-5 h-5" />
                                                </div>
                                            </Link>
                                        )
                                    })}
                                </div>
                            )}
                        </div>
                    ))}

                    {/* Mobile actions */}
                    <div className="w-full mt-auto pt-8 border-t border-black/5 dark:border-white/5">
                        <div className="mobile-item flex items-center justify-between gap-3 mb-6">
                            <button
                                onClick={cycleLang}
                                className="group flex-1 flex items-center justify-center gap-3 py-2 text-slate-700 dark:text-slate-200 hover:text-[#079ACD] dark:hover:text-white transition-colors duration-300"
                            >
                                <div className="lang-flag flex items-center justify-center transition-transform duration-300 group-hover:scale-110 drop-shadow-sm">
                                    {currentLang === 'es' ? (
                                        <ReactCountryFlag
                                            countryCode="MX"
                                            svg
                                            style={{
                                                width: '3.5em',
                                                height: '3.5em',
                                                objectFit: 'cover',
                                                borderRadius: '100%',
                                            }}
                                            title="MX"
                                        />
                                    ) : (
                                        <ReactCountryFlag
                                            countryCode="US"
                                            svg
                                            style={{
                                                width: '3.5em',
                                                height: '3.5em',
                                                objectFit: 'cover',
                                                borderRadius: '100%',
                                            }}
                                            title="US"
                                        />
                                    )}
                                </div>
                                <span className="lang-text uppercase font-bold text-sm tracking-wider">
                                    {currentLang}
                                </span>
                            </button>

                            <button
                                onClick={toggleTheme}
                                className="flex-none p-3.5 transition-all hover:scale-105"
                                style={{
                                    background: 'rgba(128,128,128,0.05)',
                                    borderRadius: '1rem',
                                    border: '1px solid rgba(128,128,128,0.1)',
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
                            className="mobile-item flex justify-center items-center px-8 py-3.5 text-[15px] font-bold text-white transition-all hover:scale-105 w-full"
                            style={{
                                background: 'linear-gradient(135deg, #0ACE3C 0%, #079ACD 100%)',
                                borderRadius: '1rem',
                                boxShadow: '0 8px 25px -8px rgba(7, 154, 205, 0.5)',
                            }}
                            onClick={toggleMenu}
                        >
                            <Image
                                src="/logos/whatsapp.svg"
                                alt="WhatsApp"
                                width={20}
                                height={20}
                                className="w-5 h-5 mr-3 flex-shrink-0 transition-transform group-hover:scale-110"
                                style={{ filter: 'brightness(0) invert(1)' }}
                            />
                            {t.actions.contact}
                        </a>
                    </div>
                </nav>
            </div>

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
