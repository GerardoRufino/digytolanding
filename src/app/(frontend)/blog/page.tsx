import React from 'react'
import Link from 'next/link'

export const metadata = {
    title: 'Blog — Digyto',
    description:
        'Artículos, guías y tendencias sobre transformación digital, IA y automatización empresarial.',
}

const ARTICULOS = [
    {
        categoria: 'Automatización',
        tiempo: '5 min de lectura',
        titulo: 'Cómo reducir el 60% de las llamadas entrantes con un chatbot bien configurado',
        resumen:
            'Un bot mal diseñado frustra a tus clientes. En este artículo te explicamos las mejores prácticas para configurar Digybot y lograr que resuelva las consultas más comunes sin intervención humana.',
        href: '#',
        destacado: true,
    },
    {
        categoria: 'Ventas',
        tiempo: '4 min de lectura',
        titulo: '5 flujos de WhatsApp que todo equipo comercial debería tener activos hoy',
        resumen:
            'Desde la captación de leads hasta el cierre de venta, te mostramos cómo automatizar cada etapa del embudo usando mensajería conversacional.',
        href: '#',
        destacado: false,
    },
    {
        categoria: 'Contact Center',
        tiempo: '6 min de lectura',
        titulo: 'Marcador predictivo vs. progresivo: cuándo usar cada uno en tu operación',
        resumen:
            'No todos los contact centers son iguales. Te ayudamos a identificar qué tipo de marcación se adapta mejor a tu volumen de llamadas y perfil de agentes.',
        href: '#',
        destacado: false,
    },
    {
        categoria: 'SAT y Fiscal',
        tiempo: '3 min de lectura',
        titulo: 'Opinión de cumplimiento negativa: cómo detectarla antes de que te bloqueen',
        resumen:
            'DigyConta monitorea en tiempo real tu estatus ante el SAT. Aquí explicamos qué la causa, qué consecuencias tiene y cómo prevenirla automáticamente.',
        href: '#',
        destacado: false,
    },
    {
        categoria: 'CRM',
        tiempo: '5 min de lectura',
        titulo: 'Por qué tu equipo de ventas pierde el 40% de los leads (y cómo evitarlo)',
        resumen:
            'Sin un CRM que centralice seguimientos, las oportunidades se caen entre los huecos. Te mostramos cómo estructurar tu pipeline para no dejar ningún lead sin atender.',
        href: '#',
        destacado: false,
    },
    {
        categoria: 'Tendencias',
        tiempo: '7 min de lectura',
        titulo: 'IA Conversacional en 2026: qué esperar y cómo preparar tu empresa',
        resumen:
            'Los modelos de lenguaje están redefiniendo la atención al cliente. Analizamos las tendencias más relevantes y qué significa esto para las PyMEs latinoamericanas.',
        href: '#',
        destacado: false,
    },
]

const CATEGORIA_COLORS: Record<string, string> = {
    Automatización: '#0ACE9E',
    Ventas: '#10B981',
    'Contact Center': '#8B5CF6',
    'SAT y Fiscal': '#079ACD',
    CRM: '#F59E0B',
    Tendencias: '#EF4444',
}

export default function BlogPage() {
    const [destacado, ...resto] = ARTICULOS

    return (
        <>
            {/* Hero */}
            <section className="text-center px-6 pt-40 pb-16">
                <div className="max-w-3xl mx-auto">
                    <p className="uppercase font-extrabold font-nunito text-sm tracking-[0.45em] bg-linear-to-r from-[#0ACE9E] to-[#079ACD] bg-clip-text text-transparent mb-4">
                        Blog
                    </p>
                    <h1 className="font-nunito font-black text-5xl md:text-6xl text-[#0D1B3E] dark:text-zinc-100 mb-6 leading-tight">
                        Aprende, automatiza{' '}
                        <span
                            className="bg-clip-text text-transparent"
                            style={{
                                backgroundImage:
                                    'linear-gradient(135deg, #0ACE3C 10%, #079ACD 100%)',
                            }}
                        >
                            y crece.
                        </span>
                    </h1>
                    <p className="text-lg text-slate-500 dark:text-zinc-400 leading-relaxed">
                        Guías prácticas, casos de uso reales y tendencias tecnológicas para empresas
                        que quieren ir un paso adelante.
                    </p>
                </div>
            </section>

            <section className="px-6 md:px-12 lg:px-20 pb-24 max-w-7xl mx-auto">
                {/* Artículo destacado */}
                <Link
                    href={destacado.href}
                    className="group flex flex-col md:flex-row gap-8 rounded-3xl border border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden mb-12 p-8"
                >
                    <div className="flex-1 flex flex-col justify-center">
                        <div className="flex items-center gap-3 mb-4">
                            <span
                                className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full"
                                style={{
                                    background:
                                        (CATEGORIA_COLORS[destacado.categoria] ?? '#0ACE9E') + '18',
                                    color: CATEGORIA_COLORS[destacado.categoria] ?? '#0ACE9E',
                                }}
                            >
                                {destacado.categoria}
                            </span>
                            <span className="text-xs text-slate-400 dark:text-zinc-500">
                                {destacado.tiempo}
                            </span>
                            <span className="text-xs font-bold text-[#0ACE9E] uppercase tracking-widest">
                                ★ Destacado
                            </span>
                        </div>
                        <h2 className="font-nunito font-black text-2xl md:text-3xl text-[#0D1B3E] dark:text-zinc-100 mb-4 leading-snug group-hover:text-[#079ACD] transition-colors duration-200">
                            {destacado.titulo}
                        </h2>
                        <p className="text-base text-slate-500 dark:text-zinc-400 leading-relaxed mb-6">
                            {destacado.resumen}
                        </p>
                        <div className="flex items-center gap-1 text-sm font-semibold text-[#079ACD]">
                            Leer artículo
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
                    <div
                        className="shrink-0 w-full md:w-72 h-48 md:h-auto rounded-2xl"
                        style={{
                            background: 'linear-gradient(135deg, #0ACE3C18 0%, #079ACD22 100%)',
                            border: '1.5px solid rgba(10,206,156,0.2)',
                        }}
                    />
                </Link>

                {/* Grid resto */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {resto.map((a, i) => (
                        <Link
                            key={i}
                            href={a.href}
                            className="group flex flex-col rounded-3xl border border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden"
                        >
                            <div
                                className="h-1.5 w-full"
                                style={{
                                    background: CATEGORIA_COLORS[a.categoria] ?? '#0ACE9E',
                                }}
                            />
                            <div className="flex flex-col flex-1 p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <span
                                        className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full"
                                        style={{
                                            background:
                                                (CATEGORIA_COLORS[a.categoria] ?? '#0ACE9E') + '18',
                                            color: CATEGORIA_COLORS[a.categoria] ?? '#0ACE9E',
                                        }}
                                    >
                                        {a.categoria}
                                    </span>
                                    <span className="text-xs text-slate-400 dark:text-zinc-500">
                                        {a.tiempo}
                                    </span>
                                </div>
                                <h2 className="font-nunito font-black text-lg text-[#0D1B3E] dark:text-zinc-100 mb-3 leading-snug group-hover:text-[#079ACD] transition-colors duration-200">
                                    {a.titulo}
                                </h2>
                                <p className="text-sm text-slate-500 dark:text-zinc-400 leading-relaxed flex-1">
                                    {a.resumen}
                                </p>
                                <div className="mt-5 flex items-center gap-1 text-sm font-semibold text-[#079ACD]">
                                    Leer artículo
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
