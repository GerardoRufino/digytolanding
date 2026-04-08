import React from 'react'
import Link from 'next/link'

export const metadata = {
    title: 'Noticias — Digyto',
    description: 'Últimas noticias, lanzamientos y novedades de Digyto y el sector tecnológico.',
}

const NOTICIAS = [
    {
        categoria: 'Producto',
        fecha: 'Marzo 2026',
        titulo: 'Digybot ahora integra IA generativa para respuestas más naturales',
        resumen:
            'La nueva versión de Digybot incorpora modelos de lenguaje avanzados que permiten conversaciones más fluidas y contextuales con los clientes.',
        href: '#',
    },
    {
        categoria: 'Empresa',
        fecha: 'Febrero 2026',
        titulo: 'Digyto expande operaciones a 5 nuevos países en Latinoamérica',
        resumen:
            'Con presencia en 19 países, Digyto consolida su liderazgo en transformación digital empresarial para mercados emergentes.',
        href: '#',
    },
    {
        categoria: 'Alianzas',
        fecha: 'Enero 2026',
        titulo: 'Nueva alianza estratégica con proveedores de telefonía cloud en México',
        resumen:
            'Digyto 3C amplía su infraestructura de Contact Center en la nube con nuevos socios tecnológicos para garantizar mayor disponibilidad.',
        href: '#',
    },
    {
        categoria: 'Producto',
        fecha: 'Diciembre 2025',
        titulo: 'DigyConta lanza módulo de conciliación automática con el SAT',
        resumen:
            'El nuevo módulo descarga y concilia CFDIs en tiempo real, reduciendo el trabajo manual de los contadores hasta en un 70%.',
        href: '#',
    },
    {
        categoria: 'Empresa',
        fecha: 'Noviembre 2025',
        titulo: 'Digyto supera los 600,000 clientes gestionados en su ecosistema',
        resumen:
            'Un hito histórico para la compañía, reflejando el crecimiento acelerado de la adopción tecnológica en empresas latinoamericanas.',
        href: '#',
    },
    {
        categoria: 'Tendencias',
        fecha: 'Octubre 2025',
        titulo: 'Reporte: el 78% de las PyMEs en LATAM planea automatizar atención al cliente en 2026',
        resumen:
            'Estudio de Digyto revela que la automatización conversacional es la prioridad número uno de transformación digital para pequeñas y medianas empresas.',
        href: '#',
    },
]

const CATEGORIA_COLORS: Record<string, string> = {
    Producto: '#079ACD',
    Empresa: '#0ACE9E',
    Alianzas: '#6366F1',
    Tendencias: '#F59E0B',
}

export default function NoticiasPage() {
    return (
        <>
            {/* Hero */}
            <section className="text-center px-6 pt-40 pb-16">
                <div className="max-w-3xl mx-auto">
                    <p className="uppercase font-extrabold font-nunito text-sm tracking-[0.45em] bg-linear-to-r from-[#0ACE9E] to-[#079ACD] bg-clip-text text-transparent mb-4">
                        Noticias
                    </p>
                    <h1 className="font-nunito font-black text-5xl md:text-6xl text-[#0D1B3E] dark:text-zinc-100 mb-6 leading-tight">
                        Lo último de{' '}
                        <span
                            className="bg-clip-text text-transparent"
                            style={{
                                backgroundImage:
                                    'linear-gradient(135deg, #0ACE3C 10%, #079ACD 100%)',
                            }}
                        >
                            Digyto
                        </span>
                    </h1>
                    <p className="text-lg text-slate-500 dark:text-zinc-400 leading-relaxed">
                        Lanzamientos, alianzas, crecimiento y tendencias del sector tecnológico que
                        impulsan a las empresas de Latinoamérica.
                    </p>
                </div>
            </section>

            {/* Grid de noticias */}
            <section className="px-6 md:px-12 lg:px-20 pb-24 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {NOTICIAS.map((n, i) => (
                        <Link
                            key={i}
                            href={n.href}
                            className="group flex flex-col rounded-3xl border border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden"
                        >
                            {/* Color bar */}
                            <div
                                className="h-1.5 w-full"
                                style={{
                                    background: CATEGORIA_COLORS[n.categoria] ?? '#0ACE9E',
                                }}
                            />
                            <div className="flex flex-col flex-1 p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <span
                                        className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full"
                                        style={{
                                            background:
                                                (CATEGORIA_COLORS[n.categoria] ?? '#0ACE9E') + '18',
                                            color: CATEGORIA_COLORS[n.categoria] ?? '#0ACE9E',
                                        }}
                                    >
                                        {n.categoria}
                                    </span>
                                    <span className="text-xs text-slate-400 dark:text-zinc-500">
                                        {n.fecha}
                                    </span>
                                </div>
                                <h2 className="font-nunito font-black text-lg text-[#0D1B3E] dark:text-zinc-100 mb-3 leading-snug group-hover:text-[#079ACD] transition-colors duration-200">
                                    {n.titulo}
                                </h2>
                                <p className="text-sm text-slate-500 dark:text-zinc-400 leading-relaxed flex-1">
                                    {n.resumen}
                                </p>
                                <div className="mt-5 flex items-center gap-1 text-sm font-semibold text-[#079ACD]">
                                    Leer más
                                    <svg
                                        className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth={2}
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M9 5l7 7-7 7"
                                        />
                                    </svg>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </>
    )
}
