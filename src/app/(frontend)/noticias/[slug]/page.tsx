import React from 'react'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@payload-config'
import { draftMode } from 'next/headers'
import { NoticiaContent } from './NoticiaContent'
import type { Media } from '@/payload-types'

const OBJECT_ID_RE = /^[0-9a-fA-F]{24}$/

async function resolveCategoria(payload: Awaited<ReturnType<typeof getPayload>>, id: unknown) {
    if (!id || typeof id !== 'string' || !OBJECT_ID_RE.test(id)) return null
    try {
        return await payload.findByID({
            collection: 'categorias-noticias',
            id,
            overrideAccess: false,
        })
    } catch {
        return null
    }
}

export const revalidate = 60

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
        collection: 'noticias',
        where: { slug: { equals: slug } },
        overrideAccess: false,
        limit: 1,
        depth: 1,
    })
    const noticia = docs[0]
    if (!noticia) return {}

    return {
        title: `${noticia.titulo} — Digyto`,
        description: noticia.resumen ?? '',
        openGraph: {
            title: `${noticia.titulo} — Digyto`,
            description: noticia.resumen ?? '',
            url: `${process.env.NEXT_PUBLIC_SERVER_URL ?? 'http://localhost:3000'}/noticias/${slug}`,
            images:
                noticia.imagen && typeof noticia.imagen === 'object'
                    ? [{ url: (noticia.imagen as Media).url! }]
                    : [],
            type: 'article',
        },
    }
}

export async function generateStaticParams() {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
        collection: 'noticias',
        overrideAccess: false,
        limit: 100,
        select: { slug: true },
    })
    return docs.map((n) => ({ slug: n.slug }))
}

export default async function NoticiaDetallePage({
    params,
}: {
    params: Promise<{ slug: string }>
}) {
    const { slug } = await params
    const { isEnabled: isDraft } = await draftMode()
    const payload = await getPayload({ config })

    const { docs } = await payload.find({
        collection: 'noticias',
        where: { slug: { equals: slug } },
        overrideAccess: isDraft,
        draft: isDraft,
        depth: 1,
        limit: 1,
    })

    const noticia = docs[0]
    if (!noticia) notFound()

    const categoria = await resolveCategoria(payload, noticia.categoria as unknown)

    return (
        <NoticiaContent
            initialData={noticia}
            categoriaObj={
                categoria
                    ? { nombre: categoria.nombre ?? undefined, color: categoria.color ?? undefined }
                    : null
            }
        />
    )
}
