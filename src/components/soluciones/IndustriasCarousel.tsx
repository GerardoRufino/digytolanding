'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const INDUSTRIAS = [
    {
        nombre: 'Banca & seguros',
        subtitulo: 'Transformamos la relación de bancos y aseguradoras con sus usuarios',
        metrica: '+70%',
        metricaLabel: 'de automatización',
        descripcion:
            'Aportamos en el diseño de flujos de datos para lograr casos de uso con impacto en la colocación de productos, el recaudo de cartera y la automatización de procesos.',
        img: '/img/home/soluciones/finanzas.svg',
        glowColor: '#6366F1',
        href: '/soluciones/finanzas',
    },
    {
        nombre: 'Salud & bienestar',
        subtitulo: 'Mejoramos la experiencia del paciente y optimizamos la operación médica',
        metrica: 'Citas 24/7',
        metricaLabel: 'sin intervención humana',
        descripcion:
            'Automatizamos la programación, confirmación y recordatorio de citas, seguimiento post-atención y resolución de dudas frecuentes sin saturar a tu personal.',
        img: '/img/home/soluciones/salud.svg',
        glowColor: '#10B981',
        href: '/soluciones/salud-y-bienestar',
    },
    {
        nombre: 'Retail & e-commerce',
        subtitulo: 'Multiplica tus cierres de venta y fideliza a tus compradores',
        metrica: '+50%',
        metricaLabel: 'en conversión de leads',
        descripcion:
            'Acompañamos a tus clientes en cada etapa del viaje de compra: consulta de catálogos en tiempo real, recuperación de carritos y soporte post-venta omnicanal.',
        img: '/img/home/soluciones/retail.svg',
        glowColor: '#F59E0B',
        href: '/soluciones/retail',
    },
    {
        nombre: 'Restaurantes',
        subtitulo: 'Acelera pedidos y mejora la experiencia de tus comensales',
        metrica: '+40%',
        metricaLabel: 'de incremento en ventas',
        descripcion:
            'Gestiona reservas y pedidos vía WhatsApp de forma automática, coordina entregas a domicilio y fideliza a tus clientes con atención al instante.',
        img: '/img/home/soluciones/restaurantes.svg',
        glowColor: '#EF4444',
        href: '/soluciones/restaurantes',
    },
    {
        nombre: 'BPO & Contact Centers',
        subtitulo: 'Infraestructura robusta para atención masiva y omnicanal',
        metrica: '100%',
        metricaLabel: 'operación sin interrupciones',
        descripcion:
            'Centraliza y escala la comunicación de tus campañas. Enruta interacciones inteligentemente y reduce tiempos de espera en altos volúmenes de contacto.',
        img: '/img/home/soluciones/bpo.svg',
        glowColor: '#8B5CF6',
        href: '/soluciones/bpo',
    },
    {
        nombre: 'Fiscal & contable',
        subtitulo: 'Control total de tu cumplimiento ante el SAT y tus finanzas',
        metrica: '100%',
        metricaLabel: 'trazabilidad en CFDI',
        descripcion:
            'Sincroniza y descarga facturas automáticamente, supervisa ingresos y egresos en tiempo real, y mantén siempre positiva tu opinión de cumplimiento fiscal.',
        img: '/img/home/soluciones/contable.svg',
        glowColor: '#0ACE9E',
        href: '/soluciones/fiscal-y-contable',
    },
]

export default function IndustriasCarousel() {
    const [active, setActive] = useState(0)

    const prev = () => setActive((p) => (p - 1 + INDUSTRIAS.length) % INDUSTRIAS.length)
    const next = () => setActive((p) => (p + 1) % INDUSTRIAS.length)

    const ind = INDUSTRIAS[active]

    return (
        <section className="relative w-full py-16 sm:py-20 overflow-hidden">
            {/* Background glow */}
            <div
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[60vw] max-w-3xl rounded-full opacity-[0.06] blur-3xl"
                style={{
                    background: `radial-gradient(ellipse, ${ind.glowColor} 0%, transparent 70%)`,
                }}
            />

            <div className="relative max-w-2xl mx-auto px-4 sm:px-6 flex flex-col items-center">
                {/* Header label */}
                <p className="uppercase font-extrabold font-nunito text-xs sm:text-sm tracking-[0.4em] mb-4 bg-linear-to-r from-[#0ACE9E] to-[#079ACD] bg-clip-text text-transparent text-center">
                    Soluciones por industria
                </p>
                <h2 className="font-nunito font-black text-3xl sm:text-4xl lg:text-5xl leading-[1.1] text-[#0D1B3E] dark:text-zinc-100 mb-4 text-center">
                    Tecnología para{' '}
                    <span
                        className="bg-clip-text text-transparent"
                        style={{
                            backgroundImage: 'linear-gradient(135deg, #0ACE3C 10%, #079ACD 100%)',
                        }}
                    >
                        cada sector.
                    </span>
                </h2>
                <div
                    className="h-1 w-16 mb-10 rounded-full"
                    style={{ background: 'linear-gradient(to right, #0ACE3C, #079ACD)' }}
                />

                {/* Nav + industry name */}
                <div className="flex items-center justify-between w-full mb-8 gap-3">
                    <button
                        onClick={prev}
                        className="shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-zinc-200 dark:border-zinc-700 bg-white/90 dark:bg-zinc-900/80 shadow flex items-center justify-center text-slate-600 dark:text-zinc-300 hover:border-transparent hover:text-white hover:bg-linear-to-r hover:from-[#0ACE3C] hover:to-[#079ACD] transition-all duration-200 active:scale-95"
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

                    <div className="flex flex-col items-center min-w-0 flex-1">
                        <span className="font-nunito font-black text-lg sm:text-xl text-[#0D1B3E] dark:text-zinc-100 truncate">
                            {ind.nombre}
                        </span>
                        <div className="mt-1.5 h-0.5 w-full max-w-40 rounded-full bg-linear-to-r from-[#0ACE3C] to-[#079ACD]" />
                    </div>

                    <button
                        onClick={next}
                        className="shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-zinc-200 dark:border-zinc-700 bg-white/90 dark:bg-zinc-900/80 shadow flex items-center justify-center text-slate-600 dark:text-zinc-300 hover:border-transparent hover:text-white hover:bg-linear-to-r hover:from-[#0ACE3C] hover:to-[#079ACD] transition-all duration-200 active:scale-95"
                        aria-label="Siguiente"
                    >
                        <svg
                            className="w-4 h-4 ml-0.5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2.5}
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>

                {/* Card */}
                <div
                    key={active}
                    className="w-full rounded-3xl border border-zinc-100 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/60 backdrop-blur-sm overflow-hidden shadow-xl"
                    style={{ animation: 'fadeSlideUp 0.35s ease both' }}
                >
                    {/* Image area with glow blob */}
                    <div className="relative flex items-center justify-center bg-slate-50 dark:bg-zinc-800/40 py-10 px-6 overflow-hidden">
                        {/* Colored glow blob */}
                        <div
                            className="absolute inset-0 pointer-events-none"
                            style={{
                                background: `radial-gradient(ellipse at 50% 60%, ${ind.glowColor}55 0%, ${ind.glowColor}22 40%, transparent 70%)`,
                            }}
                        />
                        <Image
                            src={ind.img}
                            alt={ind.nombre}
                            width={300}
                            height={240}
                            className="relative z-10 w-65 sm:w-75 h-auto object-contain drop-shadow-xl"
                        />
                    </div>

                    {/* Text content */}
                    <div className="px-6 sm:px-8 py-7">
                        <h3 className="font-nunito font-black text-2xl sm:text-3xl text-[#0D1B3E] dark:text-zinc-100 mb-2 leading-tight">
                            {ind.nombre}
                        </h3>
                        <p className="text-sm sm:text-base text-slate-500 dark:text-zinc-400 mb-5 leading-relaxed">
                            {ind.subtitulo}
                        </p>

                        {/* Metric */}
                        <div className="flex items-baseline gap-2 mb-4">
                            <span
                                className="font-nunito font-black text-2xl sm:text-3xl bg-clip-text text-transparent"
                                style={{
                                    backgroundImage: `linear-gradient(135deg, ${ind.glowColor} 0%, #079ACD 100%)`,
                                }}
                            >
                                {ind.metrica}
                            </span>
                            <span className="text-sm sm:text-base font-semibold text-slate-600 dark:text-zinc-300">
                                {ind.metricaLabel}
                            </span>
                        </div>

                        {/* Divider */}
                        <div className="h-px w-full bg-zinc-100 dark:bg-zinc-700/60 mb-5" />

                        {/* Description */}
                        <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed mb-6">
                            {ind.descripcion}
                        </p>

                        {/* CTA */}
                        <div className="relative group/btn inline-block w-full">
                            <div
                                className="absolute -inset-1 rounded-xl blur-md opacity-0 group-hover/btn:opacity-40 transition-opacity duration-300 pointer-events-none"
                                style={{ background: ind.glowColor }}
                            />
                            <Link
                                href={ind.href}
                                className="relative inline-flex w-full items-center justify-center gap-2 py-3 rounded-xl font-bold text-white text-sm transition-all duration-200 hover:scale-[1.02]"
                                style={{ background: ind.glowColor }}
                            >
                                Conocer solución
                                <svg
                                    className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1"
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

                {/* Dots indicator */}
                <div className="flex gap-2 mt-6">
                    {INDUSTRIAS.map((_, i) => (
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

            <style>{`
                @keyframes fadeSlideUp {
                    from { opacity: 0; transform: translateY(16px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </section>
    )
}
