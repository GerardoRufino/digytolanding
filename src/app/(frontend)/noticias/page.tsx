import React, { Suspense } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { getPayload } from 'payload'
import config from '@payload-config'
import type { Media } from '@/payload-types'
import { FiltrosCategorias } from './FiltrosCategorias'

export const revalidate = 60

export const metadata = {
    title: 'Noticias — Digyto',
    description: 'Últimas noticias, lanzamientos y novedades de Digyto y el sector tecnológico.',
}

function formatFecha(iso: string): string {
    return new Date(iso).toLocaleDateString('es-MX', { month: 'long', year: 'numeric' })
}

export default async function NoticiasPage({
    searchParams,
}: {
    searchParams: Promise<{ categoria?: string }>
}) {
    const { categoria: categoriaFiltro } = await searchParams
    const payload = await getPayload({ config })

    // Obtener todas las categorías para los filtros
    const { docs: todasCategorias } = await payload.find({
        collection: 'categorias-noticias',
        overrideAccess: false,
        limit: 100,
        sort: 'nombre',
    })

    const whereQuery = categoriaFiltro ? { categoria: { equals: categoriaFiltro } } : undefined

    const { docs: noticias } = await payload.find({
        collection: 'noticias',
        overrideAccess: false,
        sort: '-fechaPublicacion',
        limit: 20,
        depth: 1,
        where: whereQuery,
        select: {
            titulo: true,
            slug: true,
            categoria: true,
            fechaPublicacion: true,
            resumen: true,
            imagen: true,
        },
    })

    // Resolve categorias separately to avoid CastError with legacy string values
    const OBJECT_ID_RE = /^[0-9a-fA-F]{24}$/
    const catIds = [
        ...new Set(
            noticias
                .map((n) => n.categoria)
                .filter((c): c is string => typeof c === 'string' && OBJECT_ID_RE.test(c)),
        ),
    ]
    const categoriaMap: Record<string, { nombre: string; color: string }> = {}
    await Promise.all(
        catIds.map(async (id) => {
            try {
                const cat = await payload.findByID({
                    collection: 'categorias-noticias',
                    id,
                    overrideAccess: false,
                })
                categoriaMap[id] = { nombre: cat.nombre ?? '', color: cat.color ?? '#0ACE9E' }
            } catch {}
        }),
    )

    return (
        <>
            {/* Hero */}
            <section className="text-center px-6 pt-2 pb-16">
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

            {/* Filtros */}
            {todasCategorias.length > 0 && (
                <Suspense fallback={null}>
                    <FiltrosCategorias
                        categorias={todasCategorias.map((c) => ({
                            id: String(c.id),
                            nombre: c.nombre,
                            color: c.color ?? '#0ACE9E',
                        }))}
                    />
                </Suspense>
            )}

            {/* Grid de noticias */}
            <section className="px-6 md:px-12 lg:px-20 pb-24 max-w-7xl mx-auto">
                {noticias.length === 0 ? (
                    <p className="text-center text-slate-400 dark:text-zinc-500 py-20">
                        Próximamente nuevas noticias.
                    </p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {noticias.map((n) => (
                            <Link
                                key={n.id}
                                href={`/noticias/${n.slug}`}
                                className="noticia-card group flex flex-col rounded-3xl border border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden"
                            >
                                {/* Imagen */}
                                {n.imagen &&
                                typeof n.imagen === 'object' &&
                                (n.imagen as Media).url ? (
                                    <div className="relative w-full h-44 overflow-hidden">
                                        <Image
                                            src={(n.imagen as Media).url!}
                                            alt={(n.imagen as Media).alt ?? n.titulo}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        />
                                        {/* Color bar over image */}
                                        <div
                                            className="absolute bottom-0 left-0 right-0 h-1"
                                            style={{
                                                background:
                                                    (typeof n.categoria === 'string'
                                                        ? categoriaMap[n.categoria]?.color
                                                        : null) ?? '#0ACE9E',
                                            }}
                                        />
                                    </div>
                                ) : (
                                    <div
                                        className="h-1.5 w-full"
                                        style={{
                                            background:
                                                (typeof n.categoria === 'string'
                                                    ? categoriaMap[n.categoria]?.color
                                                    : null) ?? '#0ACE9E',
                                        }}
                                    />
                                )}
                                <div className="flex flex-col flex-1 p-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <span
                                            className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full"
                                            style={{
                                                background:
                                                    ((typeof n.categoria === 'string'
                                                        ? categoriaMap[n.categoria]?.color
                                                        : null) ?? '#0ACE9E') + '18',
                                                color:
                                                    (typeof n.categoria === 'string'
                                                        ? categoriaMap[n.categoria]?.color
                                                        : null) ?? '#0ACE9E',
                                            }}
                                        >
                                            {typeof n.categoria === 'string'
                                                ? categoriaMap[n.categoria]?.nombre ||
                                                  (!/^[0-9a-fA-F]{24}$/.test(n.categoria)
                                                      ? n.categoria
                                                      : '')
                                                : ''}
                                        </span>
                                        <span className="text-xs text-slate-400 dark:text-zinc-500">
                                            {n.fechaPublicacion
                                                ? formatFecha(n.fechaPublicacion)
                                                : ''}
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
                )}
            </section>
        </>
    )
}
