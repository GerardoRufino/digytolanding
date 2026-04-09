'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { useLivePreview } from '@payloadcms/live-preview-react'
import type { Media, Noticia } from '@/payload-types'

function formatFecha(iso: string): string {
    return new Date(iso).toLocaleDateString('es-MX', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    })
}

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

    const color = categoriaObj?.color ?? '#0ACE9E'
    const categoriaNombre =
        categoriaObj?.nombre ??
        (typeof data.categoria === 'string' && !/^[0-9a-fA-F]{24}$/.test(data.categoria)
            ? data.categoria
            : '')

    return (
        <article className="w-full max-w-4xl mx-auto px-6 pt-0 pb-24">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-slate-400 dark:text-zinc-500 mb-10">
                <Link href="/" className="hover:text-[#079ACD] transition-colors">
                    Inicio
                </Link>
                <span>/</span>
                <Link href="/noticias" className="hover:text-[#079ACD] transition-colors">
                    Noticias
                </Link>
                <span>/</span>
                <span className="text-slate-600 dark:text-zinc-300 truncate max-w-50">
                    {data.titulo}
                </span>
            </nav>

            {/* Categoría y fecha */}
            <div className="flex items-center gap-3 mb-6">
                <span
                    className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full"
                    style={{ background: color + '18', color }}
                >
                    {categoriaNombre}
                </span>
                {data.fechaPublicacion && (
                    <span className="text-sm text-slate-400 dark:text-zinc-500">
                        {formatFecha(data.fechaPublicacion)}
                    </span>
                )}
            </div>

            {/* Título */}
            <h1 className="font-nunito font-black text-4xl md:text-5xl text-[#0D1B3E] dark:text-zinc-100 leading-tight mb-6">
                {data.titulo}
            </h1>

            {/* Resumen destacado */}
            {data.resumen && (
                <p
                    className="text-xl text-slate-500 dark:text-zinc-400 leading-relaxed border-l-4 pl-5 mb-10"
                    style={{ borderColor: color }}
                >
                    {data.resumen}
                </p>
            )}

            {/* Imagen de portada */}
            {data.imagen && typeof data.imagen === 'object' && (data.imagen as Media).url && (
                <div className="mb-10 rounded-2xl overflow-hidden max-w-lg mx-auto">
                    <Image
                        src={(data.imagen as Media).url!}
                        alt={(data.imagen as Media).alt ?? data.titulo}
                        width={600}
                        height={338}
                        className="w-full object-cover"
                        priority
                        loading="eager"
                    />
                </div>
            )}

            {/* Separador */}
            <div className="h-px bg-zinc-100 dark:bg-zinc-800 mb-10" />

            {/* Contenido richText */}
            {data.contenido && (
                <div
                    className="prose prose-slate dark:prose-invert prose-lg max-w-none wrap-break-word overflow-hidden
                    prose-headings:font-nunito prose-headings:font-black prose-headings:text-[#0D1B3E] dark:prose-headings:text-zinc-100
                    prose-a:text-[#079ACD] prose-a:no-underline hover:prose-a:underline
                    prose-blockquote:border-l-[#079ACD] prose-blockquote:text-slate-500 dark:prose-blockquote:text-zinc-400
                    prose-code:bg-zinc-100 dark:prose-code:bg-zinc-800 prose-code:rounded prose-code:px-1
                    prose-img:rounded-xl"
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
                                        className={`${alignClass[alignment]} my-6 not-prose block`}
                                    >
                                        <Image
                                            src={media.url}
                                            alt={media.alt ?? ''}
                                            width={900}
                                            height={600}
                                            className="w-full h-auto rounded-xl object-cover"
                                        />
                                        {caption && (
                                            <figcaption className="text-center text-sm text-slate-500 dark:text-zinc-400 mt-2 italic">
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
                                                info: 'bg-blue-50 dark:bg-blue-950 border-l-4 border-[#079ACD] p-4 rounded-r-xl my-6',
                                                success:
                                                    'bg-emerald-50 dark:bg-emerald-950 border-l-4 border-[#0ACE9E] p-4 rounded-r-xl my-6',
                                                warning:
                                                    'bg-amber-50 dark:bg-amber-950 border-l-4 border-amber-400 p-4 rounded-r-xl my-6',
                                                error: 'bg-red-50 dark:bg-red-950 border-l-4 border-red-500 p-4 rounded-r-xl my-6',
                                            }[node.fields.tipo as string] ??
                                            'bg-zinc-50 border-l-4 border-zinc-400 p-4 rounded-r-xl my-6'
                                        }
                                    >
                                        <p className="m-0 text-sm font-medium">
                                            {node.fields.texto}
                                        </p>
                                    </div>
                                ),
                                tarjeta: ({ node }: { node: any }) => (
                                    <div
                                        key={node.id}
                                        className="border border-zinc-200 dark:border-zinc-700 rounded-2xl p-6 my-6 flex gap-4 items-start not-prose"
                                    >
                                        {node.fields.icono && (
                                            <span className="text-3xl leading-none">
                                                {node.fields.icono}
                                            </span>
                                        )}
                                        <div>
                                            <h4 className="font-nunito font-black text-[#0D1B3E] dark:text-zinc-100 mb-1">
                                                {node.fields.titulo}
                                            </h4>
                                            <p className="text-sm text-slate-500 dark:text-zinc-400 m-0">
                                                {node.fields.descripcion}
                                            </p>
                                        </div>
                                    </div>
                                ),
                                estadistica: ({ node }: { node: any }) => (
                                    <div key={node.id} className="text-center py-8 not-prose">
                                        <p
                                            className="font-nunito font-black text-5xl bg-clip-text text-transparent"
                                            style={{
                                                backgroundImage:
                                                    'linear-gradient(135deg, #0ACE3C, #079ACD)',
                                            }}
                                        >
                                            {node.fields.valor}
                                        </p>
                                        <p className="text-slate-500 dark:text-zinc-400 mt-1">
                                            {node.fields.etiqueta}
                                        </p>
                                    </div>
                                ),
                                cita: ({ node }: { node: any }) => (
                                    <figure
                                        key={node.id}
                                        className="border-l-4 border-[#079ACD] pl-6 py-2 my-8 not-prose"
                                    >
                                        <blockquote className="text-xl italic text-slate-600 dark:text-zinc-300 mb-3">
                                            &ldquo;{node.fields.texto}&rdquo;
                                        </blockquote>
                                        {node.fields.autor && (
                                            <figcaption className="text-sm font-semibold text-slate-500 dark:text-zinc-400">
                                                — {node.fields.autor}
                                                {node.fields.cargo ? `, ${node.fields.cargo}` : ''}
                                            </figcaption>
                                        )}
                                    </figure>
                                ),
                                video: ({ node }: { node: any }) => {
                                    const url: string = node.fields.url ?? ''
                                    const ytMatch = url.match(/(?:youtu\.be\/|v=)([\w-]+)/)
                                    const embedUrl = ytMatch
                                        ? `https://www.youtube.com/embed/${ytMatch[1]}`
                                        : url.replace('vimeo.com/', 'player.vimeo.com/video/')
                                    const videoSizeMap: Record<string, string> = {
                                        md: '50%',
                                        lg: '75%',
                                        full: '100%',
                                    }
                                    const videoWidth = videoSizeMap[node.fields.tamaño ?? 'full']
                                    return (
                                        <div
                                            key={node.id}
                                            className="my-8 not-prose mx-auto"
                                            style={{ width: videoWidth }}
                                        >
                                            {node.fields.titulo && (
                                                <p className="text-sm font-semibold text-slate-500 dark:text-zinc-400 mb-2">
                                                    {node.fields.titulo}
                                                </p>
                                            )}
                                            <div className="aspect-video rounded-2xl overflow-hidden">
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

            {/* Volver */}
            <div className="mt-16 pt-8 border-t border-zinc-100 dark:border-zinc-800">
                <Link
                    href="/noticias"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#079ACD] hover:underline"
                >
                    <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                    Volver a Noticias
                </Link>
            </div>
        </article>
    )
}
