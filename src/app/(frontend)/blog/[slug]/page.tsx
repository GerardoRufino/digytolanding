import React from 'react'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@payload-config'
import { draftMode } from 'next/headers'
import { BlogContent } from './BlogContent'
import type { Media } from '@/payload-types'

const OBJECT_ID_RE = /^[0-9a-fA-F]{24}$/

async function resolveCategoria(payload: Awaited<ReturnType<typeof getPayload>>, id: unknown) {
    if (!id || typeof id !== 'string' || !OBJECT_ID_RE.test(id)) return null
    try {
        return await payload.findByID({ collection: 'categorias-blog', id, overrideAccess: false })
    } catch {
        return null
    }
}

export const revalidate = 60

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
        collection: 'blog',
        where: { slug: { equals: slug } },
        overrideAccess: false,
        limit: 1,
        depth: 1,
    })
    const articulo = docs[0]
    if (!articulo) return {}

    return {
        title: `${articulo.titulo} — Digyto`,
        description: articulo.resumen ?? '',
        openGraph: {
            title: `${articulo.titulo} — Digyto`,
            description: articulo.resumen ?? '',
            url: `${process.env.NEXT_PUBLIC_SERVER_URL ?? 'http://localhost:3000'}/blog/${slug}`,
            images:
                articulo.imagen && typeof articulo.imagen === 'object'
                    ? [{ url: (articulo.imagen as Media).url! }]
                    : [],
            type: 'article',
        },
    }
}

export async function generateStaticParams() {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
        collection: 'blog',
        overrideAccess: false,
        limit: 100,
        select: { slug: true },
    })
    return docs.map((a) => ({ slug: a.slug }))
}

export default async function BlogDetallePage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const { isEnabled: isDraft } = await draftMode()
    const payload = await getPayload({ config })

    const { docs } = await payload.find({
        collection: 'blog',
        where: { slug: { equals: slug } },
        overrideAccess: isDraft,
        draft: isDraft,
        depth: 1,
        limit: 1,
    })

    const articulo = docs[0]
    if (!articulo) notFound()

    const categoria = await resolveCategoria(payload, articulo.categoria as unknown)

    return (
        <BlogContent
            initialData={articulo}
            categoriaObj={
                categoria
                    ? { nombre: categoria.nombre ?? undefined, color: categoria.color ?? undefined }
                    : null
            }
        />
    )
}
