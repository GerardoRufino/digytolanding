'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { usePathname } from 'next/navigation'
import gsap from 'gsap'
import { useTheme } from 'next-themes'
import Image from 'next/image'
import Link from 'next/link'

import { translations, type LanguageCode } from '@/lib/translations'
import {
    Moon,
    Sun,
    Menu,
    X,
    ChevronDown,
    Users,
    BookOpen,
    Landmark,
    HeartPulse,
    Utensils,
    ShoppingBag,
    Headset,
    Calculator,
    Bot,
    FileSpreadsheet,
    ServerCog,
    Newspaper,
    Rss,
} from 'lucide-react'

const navLinksData = [
    { translationKey: 'home', href: '/' },
    {
        translationKey: 'solutions',
        href: '/soluciones',
        hasDropdown: true,
        hasMegaDropdown: true,
        megaGroups: [
            {
                title: 'Por vertical',
                items: [
                    {
                        nameKey: 'Finanzas',
                        href: '/soluciones/finanzas',
                        icon: Landmark,
                        desc: 'Soluciones ágiles y seguras',
                    },
                    {
                        nameKey: 'Salud y Bienestar',
                        href: '/soluciones/salud-y-bienestar',
                        icon: HeartPulse,
                        desc: 'Tecnología para el bienestar',
                    },
                    {
                        nameKey: 'Restaurantes',
                        href: '/soluciones/restaurantes',
                        icon: Utensils,
                        desc: 'Gestión y operación eficiente',
                    },
                    {
                        nameKey: 'Retail',
                        href: '/soluciones/retail',
                        icon: ShoppingBag,
                        desc: 'Ventas y control de inventario',
                    },
                    {
                        nameKey: 'BPO',
                        href: '/soluciones/bpo',
                        icon: Headset,
                        desc: 'Optimización de procesos',
                    },
                    {
                        nameKey: 'Fiscal y contable',
                        href: '/soluciones/fiscal-y-contable',
                        icon: Calculator,
                        desc: 'Control y cumplimiento',
                    },
                ],
            },
            {
                title: 'Productos',
                items: [
                    {
                        nameKey: 'Digybot',
                        href: 'https://digybot.io',
                        icon: Bot,
                        desc: 'Asistente inteligente',
                    },
                    {
                        nameKey: 'DigyConta',
                        href: 'https://digyconta.io',
                        icon: FileSpreadsheet,
                        desc: 'Contabilidad automatizada',
                    },
                    {
                        nameKey: 'Digyto 3C',
                        href: '/soluciones/digyto-3c',
                        icon: ServerCog,
                        desc: 'Centro de control',
                    },
                    {
                        nameKey: 'CRMs',
                        href: '/soluciones/crm',
                        icon: Users,
                        desc: 'Gestión y relación comercial',
                    },
                ],
            },
        ],
    },
    { translationKey: 'services', href: '/servicios' },
    { translationKey: 'cases', href: '/casos-de-exito' },
    {
        translationKey: 'about',
        href: '',
        hasDropdown: true,
        subItems: [
            {
                nameKey: 'Nuestra Historia',
                href: '/nosotros',
                icon: BookOpen,
                desc: 'Conoce nuestra visión, misión y evolución',
            },
            {
                nameKey: 'Noticias',
                href: '/noticias',
                icon: Newspaper,
                desc: 'Lo último de Digyto y el sector',
            },
            {
                nameKey: 'Blog',
                href: '/blog',
                icon: Rss,
                desc: 'Artículos, guías y tendencias tech',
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
    const [activeMegaTab, setActiveMegaTab] = useState(0)

    // Obtenemos los textos según el idioma actual
    const t = translations[currentLang]

    // Reconstruccion de los items de navegación con los textos traducidos
    const navItems = navLinksData.map((item) => ({
        name: t.nav[item.translationKey as keyof typeof t.nav],
        href: item.href,
        hasDropdown: 'hasDropdown' in item ? item.hasDropdown : false,
        subItems: 'subItems' in item ? item.subItems : [],
        hasMegaDropdown: 'hasMegaDropdown' in item ? item.hasMegaDropdown : false,
        megaGroups: 'megaGroups' in item ? item.megaGroups : [],
    }))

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

    useEffect(() => {
        if (!mounted) return

        updateIndicatorUrl(activeNav)

        const timer1 = setTimeout(() => updateIndicatorUrl(activeNav), 350)
        const timer2 = setTimeout(() => updateIndicatorUrl(activeNav), 750)

        const handleResize = () => updateIndicatorUrl(activeNav)
        window.addEventListener('resize', handleResize)

        return () => {
            window.removeEventListener('resize', handleResize)
            clearTimeout(timer1)
            clearTimeout(timer2)
        }
    }, [activeNav, mounted, isScrolled, updateIndicatorUrl])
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

    const brandGradient = 'bg-gradient-to-br from-[#0ACE3C] to-[#079ACD]'

    // Componente reutilizable para la bandera
    const FlagIcon = ({ code }: { code: 'MX' | 'US' }) => {
        const flagUrl = `https://cdn.jsdelivr.net/gh/lipis/flag-icons/flags/4x3/${code.toLowerCase()}.svg`
        const title = code === 'MX' ? 'México' : 'United States'
        const alt = code === 'MX' ? 'Bandera de México' : 'United States Flag'

        return (
            <img
                src={flagUrl}
                width={24}
                height={18}
                title={title}
                alt={alt}
                className="w-[1.75em] h-[1.3em] md:w-[2em] md:h-[1.5em] object-cover rounded-sm"
            />
        )
    }

    return (
        <>
            {/* Cursor blob*/}
            <div
                ref={cursorBlobRef}
                className={`fixed w-40 h-40 rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2 z-0 opacity-20 blur-3xl hidden lg:block ${brandGradient}`}
            />

            <header
                className={`fixed top-0 left-0 w-full z-50 pointer-events-none transition-all duration-500 ease-out ${isScrolled ? 'pt-4' : 'pt-4 md:pt-6'}`}
            >
                <div
                    className={`mx-auto flex items-center justify-between transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-auto ${
                        isScrolled
                            ? 'max-w-350 px-6 py-4 bg-white/10 dark:bg-black/20 backdrop-blur-2xl border border-white/20 dark:border-white/10 shadow-[0_8px_32px_rgba(7,154,205,0.15)] rounded-4xl'
                            : 'max-w-[100vw] px-6 sm:px-8 lg:px-12 py-4 bg-transparent border-transparent'
                    }`}
                >
                    {/* diseño de bg del logo*/}
                    <div ref={logoRef} className="relative z-50 flex-1 flex justify-start">
                        <div className="relative group cursor-pointer">
                            <div ref={orbitalRef} className="absolute -inset-3 md:-inset-4">
                                <div
                                    className={`absolute top-0 left-1/2 w-2 h-2 md:w-3 md:h-3 rounded-full -translate-x-1/2 -translate-y-1/2 ${brandGradient}`}
                                />
                                <div
                                    className={`absolute bottom-0 left-1/2 w-1.5 h-1.5 md:w-2 md:h-2 rounded-full -translate-x-1/2 translate-y-1/2 ${brandGradient}`}
                                />
                            </div>

                            {/* Logo*/}
                            <div
                                className={`relative w-10 h-10 md:w-12 md:h-12 flex items-center justify-center transition-transform duration-500 group-hover:scale-110 [border-radius:60%_40%_30%_70%/60%_30%_70%_40%] animate-[blob_8s_ease-in-out_infinite] ${brandGradient}`}
                            >
                                <Image
                                    src="/logo.png"
                                    title="Digyto"
                                    alt="Logo"
                                    width={28}
                                    height={28}
                                    className="w-6 h-6 md:w-8 md:h-8 object-contain z-10"
                                />
                            </div>

                            <div className="absolute inset-0 opacity-0 group-hover:opacity-60 transition-opacity duration-500 blur-xl -z-10 bg-[#079ACD] [border-radius:60%_40%_30%_70%/60%_30%_70%_40%]" />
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
                                className={`absolute bottom-0 h-[3px] rounded-full pointer-events-none shadow-[0_0_10px_rgba(7,154,205,0.4)] origin-left opacity-0 ${brandGradient}`}
                                style={{ left: 0 }}
                            />

                            {navItems.map((item, index) => (
                                <div
                                    key={item.name}
                                    ref={(el) => {
                                        navItemsRef.current[index] = el
                                    }}
                                    className="group/nav relative flex flex-col justify-center h-fit w-fit"
                                    onMouseEnter={() => handleNavHover(index, true)}
                                >
                                    {item.hasMegaDropdown ||
                                    item.hasDropdown ||
                                    item.hasDropdown ? (
                                        <button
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
                                        </button>
                                    ) : (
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
                                    )}

                                    {item.hasDropdown &&
                                        !item.hasMegaDropdown &&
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

                                    {item.hasDropdown &&
                                        item.hasMegaDropdown &&
                                        item.megaGroups &&
                                        item.megaGroups.length > 0 && (
                                            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-6 opacity-0 pointer-events-none group-hover/nav:opacity-100 group-hover/nav:pointer-events-auto transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] z-50 translate-y-3 group-hover/nav:translate-y-0">
                                                {/* Invisible bridge */}
                                                <div className="absolute top-0 left-0 w-full h-6 bg-transparent" />

                                                <div className="relative bg-white/95 dark:bg-[#0B1221]/95 backdrop-blur-3xl border border-white/60 dark:border-white/10 shadow-[0_30px_60px_rgba(7,154,205,0.15)] dark:shadow-[0_30px_60px_rgba(0,0,0,0.5)] rounded-3xl overflow-hidden min-w-[800px] p-8 flex group-hover/nav:animate-in group-hover/nav:fade-in group-hover/nav:zoom-in-95 group-hover/nav:duration-500">
                                                    {/* Barra lateral izquierda */}
                                                    <div className="w-[30%] flex flex-col gap-6 border-r border-slate-200 dark:border-white/10 pr-8">
                                                        {item.megaGroups.map((group, gIdx) => (
                                                            <button
                                                                key={gIdx}
                                                                onMouseEnter={() =>
                                                                    setActiveMegaTab(gIdx)
                                                                }
                                                                className="relative flex flex-col items-start gap-1 py-2 transition-all duration-300 group/megatab text-left"
                                                            >
                                                                <span
                                                                    className={`text-lg font-bold transition-colors duration-300 ${
                                                                        activeMegaTab === gIdx
                                                                            ? 'text-[#079ACD]'
                                                                            : 'text-slate-800 dark:text-zinc-200 group-hover/megatab:text-[#079ACD]'
                                                                    }`}
                                                                >
                                                                    {group.title}
                                                                </span>
                                                                <span className="text-sm text-slate-500 dark:text-zinc-400 transition-colors duration-300 group-hover/megatab:text-slate-600 dark:group-hover/megatab:text-zinc-300">
                                                                    {gIdx === 0
                                                                        ? 'Explora soluciones por industria'
                                                                        : 'Descubre nuestros productos'}
                                                                </span>
                                                                {/* Indicador activo lateral fino */}
                                                                <div
                                                                    className={`absolute -left-6 top-1/2 -translate-y-1/2 w-1 h-3/4 rounded-r-full transition-all duration-300 ${
                                                                        activeMegaTab === gIdx
                                                                            ? 'bg-[#079ACD] opacity-100 scale-y-100'
                                                                            : 'bg-transparent opacity-0 scale-y-50'
                                                                    }`}
                                                                />
                                                            </button>
                                                        ))}
                                                    </div>

                                                    {/* Contenido derecho (Listado) */}
                                                    <div className="w-[70%] pl-8 grid relative">
                                                        {item.megaGroups.map((group, gIdx) => (
                                                            <div
                                                                key={gIdx}
                                                                style={{
                                                                    gridArea: '1 / 1 / 2 / 2',
                                                                }}
                                                                className={`w-full grid grid-cols-2 gap-y-8 gap-x-6 transition-opacity duration-300 ease-in-out ${
                                                                    activeMegaTab === gIdx
                                                                        ? 'opacity-100 z-10'
                                                                        : 'opacity-0 pointer-events-none z-0'
                                                                }`}
                                                            >
                                                                {group.items.map((sub, sIdx) => {
                                                                    const IconComp = sub.icon as any
                                                                    return (
                                                                        <Link
                                                                            key={sIdx}
                                                                            href={sub.href}
                                                                            target={
                                                                                sub.href.startsWith(
                                                                                    'http',
                                                                                )
                                                                                    ? '_blank'
                                                                                    : undefined
                                                                            }
                                                                            rel={
                                                                                sub.href.startsWith(
                                                                                    'http',
                                                                                )
                                                                                    ? 'noopener noreferrer'
                                                                                    : undefined
                                                                            }
                                                                            className="group/subitem flex flex-col items-start transition-all duration-300 hover:-translate-y-0.5"
                                                                        >
                                                                            <div className="flex items-center gap-3 mb-1">
                                                                                <IconComp className="w-5 h-5 text-[#079ACD] transition-transform duration-300 group-hover/subitem:scale-110" />
                                                                                <span className="text-base font-bold text-slate-800 dark:text-zinc-100 transition-colors group-hover/subitem:text-[#079ACD] dark:group-hover/subitem:text-[#079ACD]">
                                                                                    {sub.nameKey}
                                                                                </span>
                                                                            </div>
                                                                            <span className="text-sm font-medium text-slate-500 dark:text-zinc-400 pl-8 transition-colors group-hover/subitem:text-slate-600 dark:group-hover/subitem:text-zinc-300">
                                                                                {sub.desc}
                                                                            </span>
                                                                        </Link>
                                                                    )
                                                                })}
                                                            </div>
                                                        ))}
                                                    </div>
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
                            <div className="lang-flag flex-shrink-0 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 drop-shadow-sm min-w-[2.25em] min-h-[2.25em]">
                                {currentLang === 'es' ? (
                                    <FlagIcon code="MX" />
                                ) : (
                                    <FlagIcon code="US" />
                                )}
                            </div>
                            <span className="lang-text uppercase font-bold tracking-wider whitespace-nowrap">
                                {currentLang}
                            </span>
                        </button>
                        <button
                            onClick={toggleTheme}
                            className="relative flex items-center justify-center flex-shrink-0 w-11 h-11 md:w-12 md:h-12 transition-all hover:scale-110 overflow-hidden bg-gradient-to-br from-[#0ACE3C]/20 to-[#0ACE3C]/10 dark:from-[#079ACD]/20 dark:to-[#079ACD]/10 backdrop-blur-[20px] [border-radius:30%_70%_70%_30%/30%_30%_70%_70%] border border-[#0ACE3C]/30 dark:border-[#079ACD]/30"
                            aria-label="Toggle theme"
                        >
                            <div
                                className={`theme-ripple absolute inset-0 rounded-full scale-0 opacity-0 ${theme === 'dark' ? 'bg-[#0ACE3C]' : 'bg-[#079ACD]'}`}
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
                            className={`hidden md:flex items-center whitespace-nowrap gap-2 px-6 py-3 text-sm font-semibold text-white transition-all hover:scale-105 hover:shadow-2xl group [border-radius:20px_50px_50px_20px] shadow-[0_10px_40px_-10px_rgba(10,206,60,0.5)] ${brandGradient}`}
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
                            className={`lg:hidden p-3 transition-all hover:scale-110 backdrop-blur-[20px] [border-radius:40%_60%_60%_40%/60%_40%_60%_40%] ${
                                isMenuOpen
                                    ? `${brandGradient} border-none`
                                    : 'bg-white/5 border border-white/10 dark:bg-transparent dark:border-white/10'
                            }`}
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
                className="fixed top-0 right-0 bottom-0 w-[75vw] max-w-[18rem] z-50 lg:hidden flex flex-col justify-start overflow-y-auto opacity-0 pointer-events-none invisible translate-x-full shadow-2xl rounded-l-[2rem] bg-white/98 dark:bg-slate-900/98 backdrop-blur-[25px] border-l border-black/10 dark:border-white/10"
            >
                {/* Decorative blobs for Sidebar */}
                <div className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-20 blur-3xl pointer-events-none bg-[#079ACD]" />
                <div className="absolute bottom-20 -left-10 w-40 h-40 rounded-full opacity-20 blur-3xl pointer-events-none bg-[#0ACE3C]" />

                {/* Close Button inside Sidebar */}
                <div className="flex justify-end p-6 border-b border-black/5 dark:border-white/5">
                    <button
                        onClick={toggleMenu}
                        className={`p-3 transition-all hover:scale-110 [border-radius:40%_60%_60%_40%/60%_40%_60%_40%] ${brandGradient}`}
                        aria-label="Close menu"
                    >
                        <X className="w-5 h-5 text-white" />
                    </button>
                </div>

                <nav className="relative flex flex-col items-start gap-4 w-full px-6 pt-6 pb-12 flex-1">
                    {navItems.map((item, index) => (
                        <div key={item.name} className="w-full">
                            {item.hasDropdown ? (
                                <button
                                    className="mobile-item relative w-full flex items-center justify-between text-left py-3 text-lg sm:text-lg font-bold uppercase tracking-widest transition-all text-[#0D1B3E] dark:text-zinc-100 hover:text-[#079ACD] border-b border-black/5 dark:border-white/5"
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
                                        className={`absolute bottom-[-1px] left-0 h-[2px] transition-all duration-300 ease-out ${brandGradient}`}
                                        style={{ width: activeNav === index ? '100%' : '0' }}
                                    />
                                </button>
                            ) : (
                                <Link
                                    href={item.href}
                                    className="mobile-item relative w-full flex items-center justify-between text-left py-3 text-lg sm:text-lg font-bold uppercase tracking-widest transition-all text-[#0D1B3E] dark:text-zinc-100 hover:text-[#079ACD] border-b border-black/5 dark:border-white/5"
                                    onClick={() => {
                                        handleNavClick(index)
                                        toggleMenu()
                                    }}
                                >
                                    <span className="relative z-10">{item.name}</span>
                                    <span
                                        className={`absolute bottom-[-1px] left-0 h-[2px] transition-all duration-300 ease-out ${brandGradient}`}
                                        style={{ width: activeNav === index ? '100%' : '0' }}
                                    />
                                </Link>
                            )}

                            {/* Mobile SubItems */}
                            {item.hasDropdown &&
                                !item.hasMegaDropdown &&
                                item.subItems &&
                                item.subItems.length > 0 && (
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
                                                        <span className="text-[16px] font-bold text-[#0D1B3E] dark:text-zinc-200 group-hover/mobilesub:text-[#079ACD] transition-colors mb-1">
                                                            {sub.nameKey}
                                                        </span>
                                                        <span className="text-[12px] text-slate-500 font-medium leading-snug pr-4">
                                                            {sub.desc}
                                                        </span>
                                                    </div>
                                                    <div className="flex-none p-2.5 rounded-full bg-slate-100 dark:bg-white/5 text-slate-400 group-hover/mobilesub:bg-[#079ACD]/10 group-hover/mobilesub:text-[#079ACD] transition-colors">
                                                        <IconComp className="w-4 h-4" />
                                                    </div>
                                                </Link>
                                            )
                                        })}
                                    </div>
                                )}

                            {/* Mobile MegaGroups */}
                            {item.hasDropdown &&
                                item.hasMegaDropdown &&
                                item.megaGroups &&
                                item.megaGroups.length > 0 && (
                                    <div
                                        className={`flex flex-col gap-6 overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                                            expandedMobileNav === index
                                                ? 'max-h-[1500px] pt-5 pb-3 pl-4 border-l-[3px] border-slate-200 dark:border-white/10 ml-3 mt-2 opacity-100'
                                                : 'max-h-0 opacity-0 border-none m-0 p-0'
                                        }`}
                                    >
                                        {item.megaGroups.map((group, gIdx) => (
                                            <div key={gIdx} className="flex flex-col gap-4">
                                                <h3 className="text-xs font-bold uppercase tracking-widest text-[#079ACD] px-2">
                                                    {group.title}
                                                </h3>
                                                <div className="flex flex-col gap-4">
                                                    {group.items.map((sub, sIdx) => {
                                                        const IconComp = sub.icon as any
                                                        return (
                                                            <Link
                                                                key={sIdx}
                                                                href={sub.href}
                                                                target={
                                                                    sub.href.startsWith('http')
                                                                        ? '_blank'
                                                                        : undefined
                                                                }
                                                                rel={
                                                                    sub.href.startsWith('http')
                                                                        ? 'noopener noreferrer'
                                                                        : undefined
                                                                }
                                                                onClick={() => {
                                                                    toggleMenu()
                                                                }}
                                                                className="mobile-item flex items-center justify-between px-2 text-slate-600 dark:text-slate-400 hover:text-[#079ACD] dark:hover:text-white transition-all group/mobilesub"
                                                            >
                                                                <div className="flex flex-col pr-4">
                                                                    <span className="text-[15px] font-bold text-[#0D1B3E] dark:text-zinc-200 group-hover/mobilesub:text-[#079ACD] transition-colors mb-0.5">
                                                                        {sub.nameKey}
                                                                    </span>
                                                                    <span className="text-[12px] text-slate-500 font-medium leading-tight">
                                                                        {sub.desc}
                                                                    </span>
                                                                </div>
                                                                <div className="flex-none p-2 rounded-full bg-slate-100 dark:bg-white/5 text-slate-400 group-hover/mobilesub:bg-[#079ACD]/10 group-hover/mobilesub:text-[#079ACD] transition-colors">
                                                                    <IconComp className="w-4 h-4" />
                                                                </div>
                                                            </Link>
                                                        )
                                                    })}
                                                </div>
                                            </div>
                                        ))}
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
                                <div className="lang-flag flex-shrink-0 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 drop-shadow-sm min-w-[2.5em] min-h-[2.5em]">
                                    {currentLang === 'es' ? (
                                        <FlagIcon code="MX" />
                                    ) : (
                                        <FlagIcon code="US" />
                                    )}
                                </div>
                                <span className="lang-text uppercase font-bold text-sm tracking-wider whitespace-nowrap">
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
