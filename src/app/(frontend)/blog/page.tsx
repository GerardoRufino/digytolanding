import React, { Suspense } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { getPayload } from 'payload'
import config from '@payload-config'
import type { Media } from '@/payload-types'
import { FiltrosCategorias } from './FiltrosCategorias'
import BlogAnimator from './BlogAnimator'

export const revalidate = 60

export const metadata = {
    title: 'Blog — Digyto',
    description:
        'Artículos, guías y tendencias sobre transformación digital, IA y automatización empresarial.',
}

function formatFecha(iso: string): string {
    return new Date(iso).toLocaleDateString('es-MX', { month: 'long', year: 'numeric' })
}

export default async function BlogPage({
    searchParams,
}: {
    searchParams: Promise<{ categoria?: string }>
}) {
    const { categoria: categoriaFiltro } = await searchParams
    const payload = await getPayload({ config })

    const { docs: todasCategorias } = await payload.find({
        collection: 'categorias-blog',
        overrideAccess: false,
        limit: 100,
        sort: 'nombre',
    })

    const whereQuery = categoriaFiltro ? { categoria: { equals: categoriaFiltro } } : undefined

    const { docs: articulos } = await payload.find({
        collection: 'blog',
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

    const OBJECT_ID_RE = /^[0-9a-fA-F]{24}$/
    const catIds = [
        ...new Set(
            articulos
                .map((a) => a.categoria)
                .filter((c): c is string => typeof c === 'string' && OBJECT_ID_RE.test(c)),
        ),
    ]
    const categoriaMap: Record<string, { nombre: string; color: string }> = {}
    await Promise.all(
        catIds.map(async (id) => {
            try {
                const cat = await payload.findByID({
                    collection: 'categorias-blog',
                    id,
                    overrideAccess: false,
                })
                categoriaMap[id] = { nombre: cat.nombre ?? '', color: cat.color ?? '#0ACE9E' }
            } catch {}
        }),
    )

    return (
        <>
            <BlogAnimator />
            {/* Hero */}
            <section className="blog-hero text-center px-6 pt-2 pb-16">
                <div className="max-w-3xl mx-auto">
                    <p className="uppercase font-extrabold font-nunito text-sm tracking-[0.45em] bg-linear-to-r from-[#0ACE9E] to-[#079ACD] bg-clip-text text-transparent mb-4">
                        Blog
                    </p>
                    <h1 className="font-nunito font-black text-5xl md:text-6xl text-[#0D1B3E] dark:text-zinc-100 mb-6 leading-tight">
                        Ideas que{' '}
                        <span
                            className="bg-clip-text text-transparent"
                            style={{
                                backgroundImage:
                                    'linear-gradient(135deg, #0ACE3C 10%, #079ACD 100%)',
                            }}
                        >
                            transforman
                        </span>
                    </h1>
                    <p className="text-lg text-slate-500 dark:text-zinc-400 leading-relaxed">
                        Artículos, guías y tendencias sobre transformación digital, IA y
                        automatización empresarial.
                    </p>
                </div>
            </section>

            {/* Filtros */}
            <Suspense fallback={null}>
                <FiltrosCategorias
                    categorias={todasCategorias.map((c) => ({
                        id: String(c.id),
                        nombre: c.nombre,
                        color: c.color ?? '#0ACE9E',
                    }))}
                />
            </Suspense>

            {/* Grid de artículos */}
            <section className="px-6 md:px-12 lg:px-20 pb-24 max-w-7xl mx-auto">
                {articulos.length === 0 ? (
                    <p className="text-center text-slate-400 dark:text-zinc-500 py-20">
                        Próximamente nuevos artículos.
                    </p>
                ) : (
                    <div className="blog-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {articulos.map((a) => (
                            <Link
                                key={a.id}
                                href={`/blog/${a.slug}`}
                                className="blog-card group flex flex-col rounded-3xl border border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden"
                            >
                                {/* Imagen */}
                                {a.imagen &&
                                typeof a.imagen === 'object' &&
                                (a.imagen as Media).url ? (
                                    <div className="relative w-full h-44 overflow-hidden">
                                        <Image
                                            src={(a.imagen as Media).url!}
                                            alt={(a.imagen as Media).alt ?? a.titulo}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        />
                                        <div
                                            className="absolute bottom-0 left-0 right-0 h-1"
                                            style={{
                                                background:
                                                    (typeof a.categoria === 'string'
                                                        ? categoriaMap[a.categoria]?.color
                                                        : null) ?? '#0ACE9E',
                                            }}
                                        />
                                    </div>
                                ) : (
                                    <div
                                        className="h-1.5 w-full"
                                        style={{
                                            background:
                                                (typeof a.categoria === 'string'
                                                    ? categoriaMap[a.categoria]?.color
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
                                                    ((typeof a.categoria === 'string'
                                                        ? categoriaMap[a.categoria]?.color
                                                        : null) ?? '#0ACE9E') + '18',
                                                color:
                                                    (typeof a.categoria === 'string'
                                                        ? categoriaMap[a.categoria]?.color
                                                        : null) ?? '#0ACE9E',
                                            }}
                                        >
                                            {typeof a.categoria === 'string'
                                                ? categoriaMap[a.categoria]?.nombre ||
                                                  (!/^[0-9a-fA-F]{24}$/.test(a.categoria)
                                                      ? a.categoria
                                                      : '')
                                                : ''}
                                        </span>
                                        <span className="text-xs text-slate-400 dark:text-zinc-500">
                                            {a.fechaPublicacion
                                                ? formatFecha(a.fechaPublicacion)
                                                : ''}
                                        </span>
                                    </div>
                                    <h2 className="font-nunito font-black text-lg text-[#0D1B3E] dark:text-zinc-100 mb-3 leading-snug group-hover:text-[#079ACD] transition-colors duration-200">
                                        {a.titulo}
                                    </h2>
                                    <p className="text-sm text-slate-500 dark:text-zinc-400 leading-relaxed flex-1">
                                        {a.resumen}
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
