'use client'

import React, { useRef, useLayoutEffect, useEffect, useMemo, useState, useCallback } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Home, FolderOpen, CalendarDays, ArrowLeft, ArrowRight } from 'lucide-react'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { useLivePreview } from '@payloadcms/live-preview-react'
import type { Media, Noticia } from '@/payload-types'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* ──────────────────────── helpers ──────────────────────── */

function formatFecha(iso: string): string {
    return new Date(iso).toLocaleDateString('es-MX', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    })
}

/* Removed estimateReadTime as requested */

/* ──────────────────────── component ──────────────────────── */

export function NoticiaContent({
    initialData,
    categoriaObj,
}: {
    initialData: Noticia
    categoriaObj?: { nombre?: string; color?: string } | null
}) {
    const { data } = useLivePreview({
        initialData,
        serverURL: process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000',
        depth: 2,
    })

    const wrapRef = useRef<HTMLDivElement>(null)
    const progressRef = useRef<HTMLDivElement>(null)
    const [copied, setCopied] = useState(false)

    const color = categoriaObj?.color ?? '#0ACE9E'
    const categoriaNombre =
        categoriaObj?.nombre ??
        (typeof data.categoria === 'string' && !/^[0-9a-fA-F]{24}$/.test(data.categoria)
            ? data.categoria
            : '')

    const [currentUrl, setCurrentUrl] = useState('')

    useEffect(() => {
        setCurrentUrl(encodeURIComponent(window.location.href))
    }, [])
    const hasImage = data.imagen && typeof data.imagen === 'object' && (data.imagen as Media).url

    const handleCopyLink = useCallback(() => {
        navigator.clipboard.writeText(window.location.href)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }, [])

    /* ──────────────── GSAP animations ──────────────── */
    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            /* ── Reading progress bar ── */
            gsap.to(progressRef.current, {
                scaleX: 1,
                ease: 'none',
                scrollTrigger: {
                    trigger: wrapRef.current,
                    start: 'top top',
                    end: 'bottom bottom',
                    scrub: 0.3,
                },
            })

            /* ── Hero entrance timeline ── */
            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

            tl.from('.nc-breadcrumb', { y: -14, opacity: 0, duration: 0.55, delay: 0.1 })
                .from('.nc-tag', { y: 16, opacity: 0, duration: 0.55, stagger: 0.08 }, '-=0.25')
                .from('.nc-title', { y: 36, opacity: 0, duration: 0.85 }, '-=0.35')
                .from(
                    '.nc-divider',
                    { scaleX: 0, transformOrigin: 'left center', duration: 0.7 },
                    '-=0.55',
                )
                .from('.nc-lead', { y: 20, opacity: 0, duration: 0.75 }, '-=0.5')
                .from(
                    '.nc-hero-image',
                    { y: 40, opacity: 0, scale: 0.97, duration: 1.1, ease: 'power2.out' },
                    '-=0.5',
                )
                .from(
                    '.nc-sidebar-card',
                    { x: 30, opacity: 0, duration: 0.7, ease: 'power2.out' },
                    '-=0.7',
                )

            /* ── Parallax hero image ── */
            if (document.querySelector('.nc-hero-img-inner')) {
                gsap.to('.nc-hero-img-inner', {
                    yPercent: 12,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: '.nc-hero-image',
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: true,
                    },
                })
            }

            /* ── Floating orbs ── */
            gsap.utils.toArray<HTMLElement>('.nc-orb').forEach((orb, i) => {
                gsap.to(orb, {
                    y: `random(-30, 30)`,
                    x: `random(-20, 20)`,
                    duration: gsap.utils.random(4, 7),
                    ease: 'sine.inOut',
                    repeat: -1,
                    yoyo: true,
                    delay: i * 0.5,
                })
            })

            /* ── Scroll-triggered: body content paragraphs ── */
            gsap.utils.toArray<HTMLElement>('.nc-body > *').forEach((el) => {
                gsap.fromTo(
                    el,
                    { y: 30, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.7,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: el,
                            start: 'top 88%',
                            toggleActions: 'play none none none',
                        },
                    },
                )
            })

            /* ── Scroll-triggered: footer ── */
            gsap.fromTo(
                '.nc-footer',
                { y: 24, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.7,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.nc-footer',
                        start: 'top 92%',
                        toggleActions: 'play none none none',
                    },
                },
            )
        }, wrapRef)

        return () => ctx.revert()
    }, [])

    return (
        <div ref={wrapRef} className="w-full pb-28 relative">
            {/* ── Decorative floating orbs ────────────────────────── */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
                <div
                    className="nc-orb absolute top-[10%] right-[8%] w-64 h-64 rounded-full opacity-[0.06] blur-[100px]"
                    style={{ background: color }}
                />
                <div
                    className="nc-orb absolute top-[45%] left-[5%] w-80 h-80 rounded-full opacity-[0.05] blur-[120px]"
                    style={{ background: '#079ACD' }}
                />
                <div
                    className="nc-orb absolute bottom-[15%] right-[15%] w-56 h-56 rounded-full opacity-[0.07] blur-[90px]"
                    style={{ background: `linear-gradient(135deg, ${color}, #079ACD)` }}
                />
            </div>

            {/* ── Ambient glow behind header ──────────────────────── */}
            <div
                className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-full lg:w-[1000px] h-[600px] rounded-full opacity-[0.08] blur-[160px] -z-10"
                style={{
                    background: `radial-gradient(ellipse, ${color} 0%, #079ACD 60%, transparent 100%)`,
                }}
            />

            {/* ── Mobile Breadcrumb ── */}
            <nav className="lg:hidden nc-breadcrumb px-5 sm:px-8 pt-6 sm:pt-8 mb-2">
                <div className="flex items-center gap-2 text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500 flex-wrap">
                    <Link
                        href="/"
                        className="hover:text-zinc-300 transition-colors duration-200 flex items-center gap-1.5"
                    >
                        <Home className="w-3 h-3" />
                        Inicio
                    </Link>
                    <span className="text-zinc-300 dark:text-zinc-700">/</span>
                    <Link
                        href="/noticias"
                        className="hover:text-zinc-300 transition-colors duration-200"
                    >
                        Noticias
                    </Link>
                    <span className="text-zinc-300 dark:text-zinc-700">/</span>
                    <span
                        className="truncate max-w-[150px] text-transparent bg-clip-text"
                        style={{ backgroundImage: `linear-gradient(135deg, ${color}, #079ACD)` }}
                    >
                        {data.titulo}
                    </span>
                </div>
            </nav>

            {/* ── Two-column layout ──────────────────────────────── */}
            <div className="px-5 sm:px-8 lg:px-16 xl:px-24 pt-4 lg:pt-14">
                <div className="flex flex-col lg:flex-row gap-10 xl:gap-20 relative">
                    {/* ━━ LEFT Sidebar (Sticky) ━━ */}
                    <aside className="hidden lg:block w-56 xl:w-64 shrink-0 -mt-2">
                        <div className="nc-sidebar-card sticky top-32">
                            {/* ── Desktop Breadcrumb ── */}
                            <nav className="nc-breadcrumb mb-14">
                                <div className="flex items-center gap-2 text-[10px] xl:text-[11px] font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500 flex-wrap leading-relaxed">
                                    <Link
                                        href="/"
                                        className="hover:text-[#079ACD] transition-colors duration-200 flex items-center gap-1.5"
                                    >
                                        <Home className="w-3 h-3 text-zinc-300 dark:text-zinc-700" />
                                        Inicio
                                    </Link>
                                    <span className="text-zinc-300 dark:text-zinc-700">/</span>
                                    <Link
                                        href="/noticias"
                                        className="hover:text-[#079ACD] transition-colors duration-200"
                                    >
                                        Noticias
                                    </Link>
                                    <span className="text-zinc-300 dark:text-zinc-700">/</span>
                                    <span
                                        className="truncate max-w-[120px] xl:max-w-[150px] text-transparent bg-clip-text"
                                        style={{
                                            backgroundImage: `linear-gradient(135deg, ${color}, #079ACD)`,
                                        }}
                                    >
                                        {data.titulo}
                                    </span>
                                </div>
                            </nav>

                            {/* ── Categoría ── */}
                            {categoriaNombre && (
                                <div className="mb-10 relative group/meta">
                                    <div
                                        className="absolute -left-4 top-0 bottom-0 w-[2px] rounded-full scale-y-50 group-hover/meta:scale-y-100 transition-transform duration-300 origin-top"
                                        style={{ backgroundColor: color }}
                                    />
                                    <p className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500 mb-2.5 flex items-center gap-2">
                                        <FolderOpen className="w-3 h-3 opacity-70" />
                                        Categoría
                                    </p>
                                    <p
                                        className="text-lg xl:text-xl font-black font-nunito leading-tight"
                                        style={{ color }}
                                    >
                                        {categoriaNombre}
                                    </p>
                                </div>
                            )}

                            {/* ── Fecha ── */}
                            {data.fechaPublicacion && (
                                <div className="mb-12 relative group/meta">
                                    <div className="absolute -left-4 top-0 bottom-0 w-[2px] rounded-full scale-y-50 group-hover/meta:scale-y-100 transition-transform duration-300 origin-top bg-[#079ACD]" />
                                    <p className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500 mb-2.5 flex items-center gap-2">
                                        <CalendarDays className="w-3 h-3 opacity-70" />
                                        Publicado
                                    </p>
                                    <p className="text-base xl:text-lg font-bold text-zinc-700 dark:text-zinc-300 leading-tight">
                                        {formatFecha(data.fechaPublicacion)}
                                    </p>
                                </div>
                            )}

                            {/* ── CTA ── */}
                            <div className="pt-2">
                                <Link
                                    href="/noticias"
                                    className="group inline-flex items-center gap-3 text-sm font-black hover:gap-4 transition-all duration-300"
                                    style={{ color }}
                                >
                                    <div
                                        className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 border-2 transition-colors duration-300 group-hover:bg-opacity-20"
                                        style={{
                                            borderColor: color,
                                            backgroundColor: color + '10',
                                        }}
                                    >
                                        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                                    </div>
                                    <span className="underline decoration-2 underline-offset-[5px]">
                                        Ver más noticias
                                    </span>
                                </Link>
                            </div>
                        </div>
                    </aside>

                    {/* ━━ Main column ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
                    <div className="flex-1 min-w-0 md:pl-2 xl:pl-6 pt-4 lg:pt-0">
                        {/* ── Hero header ─────────────────────────────── */}
                        <header className="mb-10 sm:mb-14">
                            {/* Título */}
                            <h1 className="nc-title font-nunito font-black text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-[#0D1B3E] dark:text-zinc-100 mb-6 max-w-4xl">
                                {data.titulo}
                            </h1>

                            {/* Línea de acento animada */}
                            <div
                                className="nc-divider h-1 w-24 rounded-full mb-8"
                                style={{
                                    background: `linear-gradient(to right, ${color}, #079ACD)`,
                                }}
                            />

                            {/* Resumen / lead */}
                            {data.resumen && (
                                <p className="nc-lead text-lg sm:text-xl text-[#4b5563] dark:text-zinc-400 leading-relaxed max-w-3xl">
                                    {data.resumen}
                                </p>
                            )}
                        </header>

                        {/* ── Imagen de portada con parallax ──────────── */}
                        {hasImage && (
                            <div className="nc-hero-image mb-14 sm:mb-16 relative group">
                                <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden relative">
                                    {/* Gradient overlay */}
                                    <div
                                        className="absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                                        style={{
                                            background: `linear-gradient(180deg, transparent 50%, ${color}22 100%)`,
                                        }}
                                    />
                                    <div className="nc-hero-img-inner">
                                        <Image
                                            src={(data.imagen as Media).url!}
                                            alt={(data.imagen as Media).alt ?? data.titulo}
                                            width={1280}
                                            height={720}
                                            className="w-full object-cover max-h-[55vh] lg:max-h-[60vh] transform scale-[1.05]"
                                            priority
                                        />
                                    </div>
                                </div>
                                {/* Accent bar beneath the image */}
                                <div
                                    className="h-[3px] rounded-full mt-0 opacity-80"
                                    style={{
                                        background: `linear-gradient(to right, ${color}, #079ACD, transparent)`,
                                    }}
                                />
                            </div>
                        )}

                        {/* ── Separador when no image ─────────────────── */}
                        {!hasImage && (
                            <div
                                className="h-px mb-14"
                                style={{
                                    background: `linear-gradient(to right, transparent, ${color}55, transparent)`,
                                }}
                            />
                        )}

                        {/* ── Cuerpo del artículo ─────────────────────── */}
                        {data.contenido && (
                            <div
                                className="nc-body
                                    prose prose-slate dark:prose-invert prose-lg max-w-none
                                    wrap-break-word overflow-hidden
                                    prose-headings:font-nunito prose-headings:font-black
                                    prose-headings:text-[#0D1B3E] dark:prose-headings:text-zinc-100
                                    prose-h2:text-3xl sm:prose-h2:text-4xl prose-h2:leading-tight prose-h2:mt-14 prose-h2:mb-6
                                    prose-h3:text-2xl prose-h3:leading-snug prose-h3:mt-10
                                    prose-p:text-[#4b5563] dark:prose-p:text-zinc-400 prose-p:leading-[1.85]
                                    prose-a:text-[#079ACD] prose-a:no-underline hover:prose-a:underline prose-a:font-semibold
                                    prose-blockquote:border-l-[#079ACD]
                                    prose-blockquote:text-slate-500 dark:prose-blockquote:text-zinc-400
                                    prose-code:bg-zinc-100 dark:prose-code:bg-zinc-800
                                    prose-code:rounded-md prose-code:px-2 prose-code:py-1 prose-code:text-sm
                                    prose-img:rounded-2xl prose-img:shadow-xl
                                    prose-li:marker:text-[#079ACD]
                                    prose-hr:border-zinc-200 dark:prose-hr:border-zinc-800"
                            >
                                <RichText
                                    data={data.contenido}
                                    converters={({ defaultConverters }) => ({
                                        ...defaultConverters,
                                        upload: ({ node }: { node: any }) => {
                                            const media = node.value as Media
                                            if (!media?.url) return null
                                            const sizeMap: Record<string, string> = {
                                                sm: '25%',
                                                md: '50%',
                                                lg: '75%',
                                                full: '100%',
                                            }
                                            const alignClass: Record<string, string> = {
                                                left: 'mr-auto',
                                                center: 'mx-auto',
                                                right: 'ml-auto',
                                            }
                                            const size = node.fields?.size ?? 'full'
                                            const alignment = node.fields?.alignment ?? 'center'
                                            const caption = node.fields?.caption
                                            return (
                                                <figure
                                                    key={node.id}
                                                    style={{ width: sizeMap[size] }}
                                                    className={`${alignClass[alignment]} my-10 not-prose block`}
                                                >
                                                    <div className="rounded-2xl overflow-hidden shadow-xl group/img">
                                                        <Image
                                                            src={media.url}
                                                            alt={media.alt ?? ''}
                                                            width={900}
                                                            height={600}
                                                            className="w-full h-auto object-cover transition-transform duration-700 group-hover/img:scale-[1.03]"
                                                        />
                                                    </div>
                                                    {caption && (
                                                        <figcaption className="text-center text-sm text-slate-500 dark:text-zinc-400 mt-3 italic">
                                                            {caption}
                                                        </figcaption>
                                                    )}
                                                </figure>
                                            )
                                        },
                                        blocks: {
                                            callout: ({ node }: { node: any }) => (
                                                <div
                                                    key={node.id}
                                                    className={
                                                        {
                                                            info: 'bg-blue-50 dark:bg-blue-950/40 border-l-4 border-[#079ACD] p-6 rounded-r-2xl my-8 backdrop-blur-sm',
                                                            success:
                                                                'bg-emerald-50 dark:bg-emerald-950/40 border-l-4 border-[#0ACE9E] p-6 rounded-r-2xl my-8 backdrop-blur-sm',
                                                            warning:
                                                                'bg-amber-50 dark:bg-amber-950/40 border-l-4 border-amber-400 p-6 rounded-r-2xl my-8 backdrop-blur-sm',
                                                            error: 'bg-red-50 dark:bg-red-950/40 border-l-4 border-red-500 p-6 rounded-r-2xl my-8 backdrop-blur-sm',
                                                        }[node.fields.tipo as string] ??
                                                        'bg-zinc-50 dark:bg-zinc-900/40 border-l-4 border-zinc-400 p-6 rounded-r-2xl my-8 backdrop-blur-sm'
                                                    }
                                                >
                                                    <p className="m-0 text-sm font-medium leading-relaxed">
                                                        {node.fields.texto}
                                                    </p>
                                                </div>
                                            ),
                                            tarjeta: ({ node }: { node: any }) => (
                                                <div
                                                    key={node.id}
                                                    className="border border-zinc-200 dark:border-zinc-700/60 rounded-2xl p-6 my-8 flex gap-5 items-start not-prose bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm hover:border-[#079ACD]/40 transition-colors duration-300"
                                                >
                                                    {node.fields.icono && (
                                                        <span className="text-3xl leading-none shrink-0 mt-0.5">
                                                            {node.fields.icono}
                                                        </span>
                                                    )}
                                                    <div>
                                                        <h4 className="font-nunito font-black text-[#0D1B3E] dark:text-zinc-100 mb-1.5 text-lg">
                                                            {node.fields.titulo}
                                                        </h4>
                                                        <p className="text-sm text-[#4b5563] dark:text-zinc-400 m-0 leading-relaxed">
                                                            {node.fields.descripcion}
                                                        </p>
                                                    </div>
                                                </div>
                                            ),
                                            estadistica: ({ node }: { node: any }) => (
                                                <div
                                                    key={node.id}
                                                    className="text-center py-12 my-8 not-prose relative"
                                                >
                                                    <div
                                                        className="absolute inset-0 rounded-3xl opacity-[0.04]"
                                                        style={{
                                                            background: `radial-gradient(circle, ${color}, transparent 70%)`,
                                                        }}
                                                    />
                                                    <p
                                                        className="relative font-nunito font-black text-6xl sm:text-7xl bg-clip-text text-transparent"
                                                        style={{
                                                            backgroundImage:
                                                                'linear-gradient(135deg, #0ACE3C, #079ACD)',
                                                        }}
                                                    >
                                                        {node.fields.valor}
                                                    </p>
                                                    <p className="relative text-[#4b5563] dark:text-zinc-400 mt-3 font-semibold uppercase tracking-widest text-sm">
                                                        {node.fields.etiqueta}
                                                    </p>
                                                </div>
                                            ),
                                            cita: ({ node }: { node: any }) => (
                                                <figure
                                                    key={node.id}
                                                    className="pl-8 py-4 my-12 not-prose border-l-4 relative"
                                                    style={{ borderColor: color }}
                                                >
                                                    <div
                                                        className="absolute -left-3 -top-2 text-6xl font-black opacity-[0.08] select-none"
                                                        style={{ color }}
                                                    >
                                                        &ldquo;
                                                    </div>
                                                    <blockquote className="relative text-xl sm:text-2xl italic text-slate-600 dark:text-zinc-300 leading-snug mb-4 font-nunito font-black">
                                                        &ldquo;{node.fields.texto}&rdquo;
                                                    </blockquote>
                                                    {node.fields.autor && (
                                                        <figcaption className="text-sm font-semibold text-slate-500 dark:text-zinc-400 flex items-center gap-2">
                                                            <span
                                                                className="w-6 h-px rounded-full inline-block"
                                                                style={{ background: color }}
                                                            />
                                                            {node.fields.autor}
                                                            {node.fields.cargo
                                                                ? `, ${node.fields.cargo}`
                                                                : ''}
                                                        </figcaption>
                                                    )}
                                                </figure>
                                            ),
                                            video: ({ node }: { node: any }) => {
                                                const url: string = node.fields.url ?? ''
                                                const ytMatch = url.match(
                                                    /(?:youtu\.be\/|v=)([\w-]+)/,
                                                )
                                                const embedUrl = ytMatch
                                                    ? `https://www.youtube.com/embed/${ytMatch[1]}`
                                                    : url.replace(
                                                          'vimeo.com/',
                                                          'player.vimeo.com/video/',
                                                      )
                                                const videoSizeMap: Record<string, string> = {
                                                    md: '50%',
                                                    lg: '75%',
                                                    full: '100%',
                                                }
                                                const videoWidth =
                                                    videoSizeMap[node.fields.tamaño ?? 'full']
                                                return (
                                                    <div
                                                        key={node.id}
                                                        className="my-12 not-prose mx-auto"
                                                        style={{ width: videoWidth }}
                                                    >
                                                        {node.fields.titulo && (
                                                            <p className="text-sm font-semibold text-[#4b5563] dark:text-zinc-400 mb-3">
                                                                {node.fields.titulo}
                                                            </p>
                                                        )}
                                                        <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl ring-1 ring-zinc-200/20 dark:ring-zinc-700/30">
                                                            <iframe
                                                                src={embedUrl}
                                                                className="w-full h-full"
                                                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                                allowFullScreen
                                                            />
                                                        </div>
                                                    </div>
                                                )
                                            },
                                        },
                                    })}
                                />
                            </div>
                        )}

                        {/* ── Footer del artículo ─────────────────────── */}
                        <div className="nc-footer mt-16 sm:mt-20 pt-10 border-t border-zinc-200 dark:border-zinc-800">
                            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                                {/* Share actions */}
                                <div className="flex items-center gap-2">
                                    <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mr-2">
                                        Compartir
                                    </span>
                                    {/* Copy link */}
                                    <button
                                        onClick={handleCopyLink}
                                        className="group/share flex items-center justify-center w-10 h-10 rounded-full border border-zinc-200 dark:border-zinc-700 hover:border-[#079ACD] hover:bg-[#079ACD]/10 transition-all duration-300"
                                        title="Copiar enlace"
                                    >
                                        {copied ? (
                                            <svg
                                                className="w-4 h-4 text-[#0ACE9E]"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                                strokeWidth={2.5}
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M5 13l4 4L19 7"
                                                />
                                            </svg>
                                        ) : (
                                            <svg
                                                className="w-4 h-4 text-zinc-400 group-hover/share:text-[#079ACD] transition-colors"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                                strokeWidth={2}
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                                                />
                                            </svg>
                                        )}
                                    </button>
                                    {/* Twitter/X */}
                                    <a
                                        href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(data.titulo)}&url=${currentUrl}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group/share flex items-center justify-center w-10 h-10 rounded-full border border-zinc-200 dark:border-zinc-700 hover:border-[#079ACD] hover:bg-[#079ACD]/10 transition-all duration-300"
                                        title="Compartir en X"
                                    >
                                        <svg
                                            className="w-4 h-4 text-zinc-400 group-hover/share:text-[#079ACD] transition-colors"
                                            viewBox="0 0 24 24"
                                            fill="currentColor"
                                        >
                                            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                        </svg>
                                    </a>
                                    {/* LinkedIn */}
                                    <a
                                        href={`https://www.linkedin.com/sharing/share-offsite/?url=${currentUrl}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group/share flex items-center justify-center w-10 h-10 rounded-full border border-zinc-200 dark:border-zinc-700 hover:border-[#079ACD] hover:bg-[#079ACD]/10 transition-all duration-300"
                                        title="Compartir en LinkedIn"
                                    >
                                        <svg
                                            className="w-4 h-4 text-zinc-400 group-hover/share:text-[#079ACD] transition-colors"
                                            viewBox="0 0 24 24"
                                            fill="currentColor"
                                        >
                                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                        </svg>
                                    </a>
                                    {/* WhatsApp */}
                                    <a
                                        href={`https://wa.me/?text=${encodeURIComponent(data.titulo + ' — ')}${currentUrl}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group/share flex items-center justify-center w-10 h-10 rounded-full border border-zinc-200 dark:border-zinc-700 hover:border-[#25D366] hover:bg-[#25D366]/10 transition-all duration-300"
                                        title="Compartir en WhatsApp"
                                    >
                                        <svg
                                            className="w-4 h-4 text-zinc-400 group-hover/share:text-[#25D366] transition-colors"
                                            viewBox="0 0 24 24"
                                            fill="currentColor"
                                        >
                                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                        </svg>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
