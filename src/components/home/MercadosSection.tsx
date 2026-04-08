'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

const MERCADOS = [
    {
        tab: 'Finanzas',
        titulo: 'Sector Financiero',
        subtitulo: 'Interacciones seguras, ágiles y confidenciales.',
        metrica: '+85%',
        metricaLabel: 'de agilidad en procesos',
        img: '/img/home/soluciones/finanzas.svg',
        glowColor: '#6366F1',
        parrafo:
            'Transforma la relación con tus usuarios garantizando el cumplimiento normativo. Automatiza procesos clave como la pre-calificación de créditos, el onboarding digital, recordatorios de cobranza y consultas de saldo con la máxima seguridad.',
        ctaSecundario: 'Ver casos de éxito',
        icon: (
            <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
            </svg>
        ),
    },
    {
        tab: 'Salud y Bienestar',
        titulo: 'Salud y Bienestar',
        subtitulo: 'Atención médica centrada en el paciente.',
        metrica: 'Citas 24/7',
        img: '/img/home/soluciones/salud.svg',
        glowColor: '#10B981',
        metricaLabel: 'sin intervención humana',
        parrafo:
            'Mejora la experiencia de tus pacientes automatizando la programación, confirmación y recordatorio de consultas. Brinda seguimiento post-atención y resuelve dudas frecuentes al instante sin saturar a tu personal administrativo o médico.',
        ctaSecundario: 'Ver casos de éxito',
        icon: (
            <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
            </svg>
        ),
    },
    {
        tab: 'Restaurantes',
        titulo: 'Restaurantes y Bebidas',
        subtitulo: 'Acelera tus pedidos y mejora la experiencia de tus comensales.',
        metrica: '+40%',
        metricaLabel: 'de incremento en ventas',
        img: '/img/home/soluciones/restaurantes.svg',
        glowColor: '#EF4444',
        parrafo:
            'Agiliza la toma de pedidos a través de WhatsApp y redes sociales. Gestiona reservas de forma automática, coordina entregas a domicilio y ofrece un servicio al cliente instantáneo que fideliza a tus compradores.',
        ctaSecundario: 'Ver casos de éxito',
        icon: (
            <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
            >
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
        ),
    },
    {
        tab: 'Retail',
        titulo: 'Retail & Comercio Electrónico',
        subtitulo: 'Multiplica tus cierres de venta y fideliza a tus clientes.',
        metrica: '+50%',
        metricaLabel: 'en conversión al instante',
        img: '/img/home/soluciones/retail.svg',
        glowColor: '#F59E0B',
        parrafo:
            'Acompaña a tus compradores en cada paso de su viaje. Automatiza la consulta de catálogos e inventarios en tiempo real, recupera carritos abandonados y brinda un soporte post-venta omnicanal impecable.',
        ctaSecundario: 'Ver casos de éxito',
        icon: (
            <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.35 2.7A1 1 0 007 17h10a1 1 0 00.95-1.31L17 13M17 17a2 2 0 11-4 0m-6 0a2 2 0 11-4 0"
                />
            </svg>
        ),
    },
    {
        tab: 'BPO',
        titulo: 'Agencias BPO y Contact Centers',
        subtitulo: 'Infraestructura robusta para atención masiva.',
        metrica: '100%',
        metricaLabel: 'operación omnicanal sin interrupciones',
        img: '/img/home/soluciones/bpo.svg',
        glowColor: '#8B5CF6',
        parrafo:
            'Centraliza y escala la comunicación de tus campañas corporativas. Enruta interacciones inteligentemente y dota a tus agentes de las herramientas tecnológicas necesarias para reducir tiempos de espera en altos volúmenes de soporte técnico.',
        ctaSecundario: 'Ver casos de éxito',
        icon: (
            <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0"
                />
            </svg>
        ),
    },
    {
        tab: 'Fiscal y Contable',
        titulo: 'Contadores y Dueños de Negocio',
        subtitulo: 'Control total de tu cumplimiento ante el SAT.',
        metrica: '100%',
        metricaLabel: 'trazabilidad en CFDI',
        img: '/img/home/soluciones/contable.svg',
        glowColor: '#0ACE9E',
        parrafo:
            'Optimiza la gestión administrativa de tu despacho o empresa. Sincroniza y descarga facturas automáticamente, supervisa ingresos y egresos en tiempo real, y asegura que la opinión de cumplimiento fiscal siempre esté positiva.',
        ctaSecundario: 'Conocer más',
        icon: (
            <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
            </svg>
        ),
    },
]

export default function MercadosSection() {
    const [active, setActive] = useState(0)
    const m = MERCADOS[active]

    const prev = () => setActive((p) => (p - 1 + MERCADOS.length) % MERCADOS.length)
    const next = () => setActive((p) => (p + 1) % MERCADOS.length)

    return (
        <section className="relative w-full py-16 md:py-20 px-6 md:px-12 lg:px-20 overflow-hidden">
            {/* Background glow */}
            <div
                className="pointer-events-none absolute bottom-0 right-0 w-225 h-150 rounded-full opacity-10 blur-3xl"
                style={{
                    background:
                        'radial-gradient(ellipse, #079ACD 0%, #0ACE3C 60%, transparent 100%)',
                }}
            />

            <div className="relative max-w-7xl mx-auto">
                {/* Header — shared */}
                <p className="uppercase font-extrabold font-nunito text-sm tracking-[0.45em] bg-linear-to-r from-[#0ACE9E] to-[#079ACD] bg-clip-text text-transparent mb-4 text-center">
                    Mercados que atendemos
                </p>
                <h2 className="font-nunito font-black text-4xl sm:text-5xl lg:text-6xl leading-[1.1] text-[#0D1B3E] dark:text-zinc-100 mb-4 text-center">
                    Soluciones para{' '}
                    <span
                        className="bg-clip-text text-transparent"
                        style={{
                            backgroundImage: 'linear-gradient(135deg, #0ACE3C 10%, #079ACD 100%)',
                        }}
                    >
                        cada industria.
                    </span>
                </h2>
                <div
                    className="h-1 w-20 mb-8 rounded-full mx-auto"
                    style={{ background: 'linear-gradient(to right, #0ACE3C, #079ACD)' }}
                />

                {/* ══════════════════════════════════════════
                    MOBILE — Carousel (visible solo en < md)
                    ══════════════════════════════════════════ */}
                <div className="md:hidden">
                    {/* Nav + nombre */}
                    <div className="flex items-center justify-between gap-3 mb-6">
                        <button
                            onClick={prev}
                            className="shrink-0 w-10 h-10 rounded-full border border-zinc-200 dark:border-zinc-700 bg-white/90 dark:bg-zinc-900/80 shadow flex items-center justify-center text-slate-600 dark:text-zinc-300 hover:border-transparent hover:text-white transition-all duration-200 active:scale-95"
                            style={{}}
                            aria-label="Anterior"
                        >
                            <svg
                                className="w-4 h-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2.5}
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M15 19l-7-7 7-7"
                                />
                            </svg>
                        </button>

                        <div className="flex flex-col items-center flex-1 min-w-0">
                            <span className="font-nunito font-black text-lg text-[#0D1B3E] dark:text-zinc-100 text-center leading-tight">
                                {m.titulo}
                            </span>
                            <div className="mt-1.5 h-0.5 w-32 rounded-full bg-linear-to-r from-[#0ACE3C] to-[#079ACD]" />
                        </div>

                        <button
                            onClick={next}
                            className="shrink-0 w-10 h-10 rounded-full border border-zinc-200 dark:border-zinc-700 bg-white/90 dark:bg-zinc-900/80 shadow flex items-center justify-center text-slate-600 dark:text-zinc-300 hover:border-transparent hover:text-white transition-all duration-200 active:scale-95"
                            aria-label="Siguiente"
                        >
                            <svg
                                className="w-4 h-4 ml-0.5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2.5}
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M9 5l7 7-7 7"
                                />
                            </svg>
                        </button>
                    </div>

                    {/* Card */}
                    <div
                        key={active}
                        className="w-full rounded-3xl border border-zinc-100 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/60 backdrop-blur-sm overflow-hidden shadow-xl"
                        style={{ animation: 'fadeSlideUp 0.3s ease both' }}
                    >
                        {/* Image with glow */}
                        <div className="relative flex items-center justify-center bg-slate-50 dark:bg-zinc-800/40 py-10 px-6 overflow-hidden">
                            <div
                                className="absolute inset-0 pointer-events-none"
                                style={{
                                    background: `radial-gradient(ellipse at 50% 60%, ${m.glowColor}55 0%, ${m.glowColor}22 40%, transparent 70%)`,
                                }}
                            />
                            <Image
                                src={m.img}
                                alt={m.titulo}
                                width={280}
                                height={220}
                                className="relative z-10 w-64 h-auto object-contain drop-shadow-xl"
                            />
                        </div>

                        {/* Text */}
                        <div className="px-6 py-6">
                            <h3 className="font-nunito font-black text-2xl text-[#0D1B3E] dark:text-zinc-100 mb-1 leading-tight">
                                {m.titulo}
                            </h3>
                            <p className="text-sm text-slate-500 dark:text-zinc-400 mb-4 leading-relaxed">
                                {m.subtitulo}
                            </p>

                            {/* Metric */}
                            <div className="flex items-baseline gap-2 mb-4">
                                <span
                                    className="font-nunito font-black text-2xl bg-clip-text text-transparent"
                                    style={{
                                        backgroundImage: `linear-gradient(135deg, ${m.glowColor} 0%, #079ACD 100%)`,
                                    }}
                                >
                                    {m.metrica}
                                </span>
                                <span className="text-sm font-semibold text-slate-600 dark:text-zinc-300">
                                    {m.metricaLabel}
                                </span>
                            </div>

                            <div className="h-px w-full bg-zinc-100 dark:bg-zinc-700/60 mb-4" />

                            <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed mb-5">
                                {m.parrafo}
                            </p>

                            <div className="flex flex-col gap-3">
                                <Link
                                    href="/nosotros#contacto"
                                    className="inline-flex justify-center items-center px-7 py-3 rounded-xl font-bold text-white text-sm"
                                    style={{
                                        background:
                                            'linear-gradient(135deg, #0ACE3C 0%, #079ACD 100%)',
                                        boxShadow: '0 10px 28px -8px rgba(10,206,60,0.4)',
                                    }}
                                >
                                    Contáctanos
                                </Link>
                                <Link
                                    href="/casos-de-exito"
                                    className="inline-flex justify-center items-center gap-2 px-7 py-3 rounded-xl font-bold text-sm text-slate-700 dark:text-zinc-200 border-2 border-zinc-200 dark:border-zinc-700"
                                >
                                    {m.ctaSecundario}
                                    <svg
                                        className="w-4 h-4"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth={2.5}
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                                        />
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Dots */}
                    <div className="flex gap-2 justify-center mt-5">
                        {MERCADOS.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setActive(i)}
                                className="h-1.5 rounded-full transition-all duration-300"
                                style={{
                                    width: i === active ? '2rem' : '0.375rem',
                                    background:
                                        i === active
                                            ? 'linear-gradient(to right, #0ACE3C, #079ACD)'
                                            : '#CBD5E1',
                                }}
                                aria-label={`Industria ${i + 1}`}
                            />
                        ))}
                    </div>
                </div>

                {/* ══════════════════════════════════════════
                    DESKTOP — Tabs + panels (visible desde md)
                    ══════════════════════════════════════════ */}
                <div className="hidden md:block">
                    {/* Tabs */}
                    <div className="flex flex-wrap gap-2 mb-6 justify-center">
                        {MERCADOS.map((item, i) => (
                            <button
                                key={item.tab}
                                onClick={() => setActive(i)}
                                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-200 border ${
                                    active === i
                                        ? 'text-white border-transparent shadow-lg'
                                        : 'text-slate-500 dark:text-zinc-400 border-zinc-200 dark:border-zinc-700 hover:border-[#079ACD] hover:text-[#079ACD]'
                                }`}
                                style={
                                    active === i
                                        ? {
                                              background:
                                                  'linear-gradient(135deg, #0ACE3C 0%, #079ACD 100%)',
                                              boxShadow: '0 8px 24px -6px rgba(10,206,60,0.4)',
                                          }
                                        : {}
                                }
                            >
                                {item.icon}
                                {item.tab}
                            </button>
                        ))}
                    </div>

                    {/* Content panels */}
                    <div className="grid">
                        {MERCADOS.map((item, i) => (
                            <div
                                key={item.tab}
                                aria-hidden={active !== i}
                                className="w-fit mx-auto rounded-3xl border border-zinc-200 dark:border-zinc-700/60 bg-white/70 dark:bg-zinc-900/50 backdrop-blur-sm px-10 py-8 flex flex-row gap-28 items-center justify-start transition-opacity duration-300"
                                style={{
                                    gridArea: '1/1',
                                    opacity: active === i ? 1 : 0,
                                    visibility: active === i ? 'visible' : 'hidden',
                                    pointerEvents: active === i ? 'auto' : 'none',
                                }}
                            >
                                {/* Left */}
                                <div className="w-full max-w-xl">
                                    <p className="uppercase font-extrabold font-nunito text-xs tracking-[0.35em] text-[#079ACD] mb-3">
                                        {item.tab}
                                    </p>
                                    <h3 className="font-nunito font-black text-3xl md:text-4xl text-[#0D1B3E] dark:text-zinc-100 leading-[1.15] mb-3">
                                        {item.titulo}
                                    </h3>
                                    <p className="text-sm md:text-base text-slate-500 dark:text-zinc-400 mb-3 leading-relaxed">
                                        {item.subtitulo}
                                    </p>
                                    <p className="text-sm md:text-base text-slate-600 dark:text-zinc-300 leading-relaxed max-w-xl">
                                        {item.parrafo}
                                    </p>

                                    <div className="flex flex-col sm:flex-row gap-3 mt-6">
                                        <Link
                                            href="/nosotros#contacto"
                                            className="inline-flex justify-center items-center px-7 py-3.5 rounded-xl font-bold text-white text-sm transition-transform duration-200 hover:scale-[1.03]"
                                            style={{
                                                background:
                                                    'linear-gradient(135deg, #0ACE3C 0%, #079ACD 100%)',
                                                boxShadow: '0 10px 28px -8px rgba(10,206,60,0.4)',
                                            }}
                                        >
                                            Contáctanos
                                        </Link>
                                        <Link
                                            href="/casos-de-exito"
                                            className="inline-flex justify-center items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm text-slate-700 dark:text-zinc-200 border-2 border-zinc-200 dark:border-zinc-700 hover:border-[#0ACE3C] transition-colors duration-200"
                                        >
                                            {item.ctaSecundario}
                                            <svg
                                                className="w-4 h-4"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                                strokeWidth={2.5}
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                                                />
                                            </svg>
                                        </Link>
                                    </div>
                                </div>

                                {/* Right: image + metric */}
                                <div
                                    className="shrink-0 flex flex-col items-center justify-between rounded-2xl overflow-hidden text-center w-52"
                                    style={{
                                        background:
                                            'linear-gradient(135deg, rgba(10,206,60,0.06) 0%, rgba(7,154,205,0.10) 100%)',
                                        border: '1.5px solid rgba(10,206,156,0.25)',
                                    }}
                                >
                                    <Image
                                        src={item.img}
                                        alt={item.titulo}
                                        width={208}
                                        height={160}
                                        className="w-full object-contain p-3"
                                    />
                                    <div className="px-4 pb-5 pt-1">
                                        <span
                                            className="font-nunito font-black text-xl md:text-2xl leading-tight bg-clip-text text-transparent"
                                            style={{
                                                backgroundImage:
                                                    'linear-gradient(135deg, #0ACE3C 10%, #079ACD 100%)',
                                            }}
                                        >
                                            {item.metrica}
                                        </span>
                                        <span className="block mt-2 text-xs uppercase tracking-widest font-semibold text-slate-400 dark:text-zinc-500">
                                            Impacto clave
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes fadeSlideUp {
                    from { opacity: 0; transform: translateY(14px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </section>
    )
}
