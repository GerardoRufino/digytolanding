import type { CollectionConfig, Block } from 'payload'
import {
    lexicalEditor,
    HeadingFeature,
    BoldFeature,
    ItalicFeature,
    UnderlineFeature,
    StrikethroughFeature,
    OrderedListFeature,
    UnorderedListFeature,
    BlockquoteFeature,
    LinkFeature,
    InlineCodeFeature,
    HorizontalRuleFeature,
    UploadFeature,
    BlocksFeature,
    EXPERIMENTAL_TableFeature,
    RelationshipFeature,
    FixedToolbarFeature,
    InlineToolbarFeature,
    AlignFeature,
    ChecklistFeature,
    IndentFeature,
    SubscriptFeature,
    SuperscriptFeature,
} from '@payloadcms/richtext-lexical'

// ── Bloques personalizados ───────────────────────────────────────────────────

const CalloutBlock: Block = {
    slug: 'callout',
    labels: { singular: 'Destacado', plural: 'Destacados' },
    fields: [
        {
            name: 'tipo',
            type: 'select',
            defaultValue: 'info',
            options: [
                { label: '💡 Info', value: 'info' },
                { label: '✅ Éxito', value: 'success' },
                { label: '⚠️ Advertencia', value: 'warning' },
                { label: '❌ Error', value: 'error' },
            ],
        },
        { name: 'texto', type: 'textarea', required: true },
    ],
}

const TarjetaBlock: Block = {
    slug: 'tarjeta',
    labels: { singular: 'Tarjeta', plural: 'Tarjetas' },
    fields: [
        { name: 'titulo', type: 'text', required: true },
        { name: 'descripcion', type: 'textarea', required: true },
        { name: 'icono', type: 'text', admin: { description: 'Emoji o texto corto. Ej: 🚀' } },
    ],
}

const EstadisticaBlock: Block = {
    slug: 'estadistica',
    labels: { singular: 'Estadística', plural: 'Estadísticas' },
    fields: [
        { name: 'valor', type: 'text', required: true, admin: { description: 'Ej: 600,000+' } },
        {
            name: 'etiqueta',
            type: 'text',
            required: true,
            admin: { description: 'Ej: clientes gestionados' },
        },
    ],
}

const CitaBlock: Block = {
    slug: 'cita',
    labels: { singular: 'Cita', plural: 'Citas' },
    fields: [
        { name: 'texto', type: 'textarea', required: true },
        { name: 'autor', type: 'text' },
        { name: 'cargo', type: 'text' },
    ],
}

const VideoBlock: Block = {
    slug: 'video',
    labels: { singular: 'Video', plural: 'Videos' },
    fields: [
        {
            name: 'url',
            type: 'text',
            required: true,
            admin: { description: 'URL de YouTube o Vimeo' },
        },
        { name: 'titulo', type: 'text' },
        {
            name: 'tamaño',
            type: 'select',
            label: 'Tamaño',
            defaultValue: 'full',
            options: [
                { label: 'Mediano (50%)', value: 'md' },
                { label: 'Grande (75%)', value: 'lg' },
                { label: 'Completo (100%)', value: 'full' },
            ],
        },
    ],
}

export const Noticias: CollectionConfig = {
    slug: 'noticias',
    admin: {
        useAsTitle: 'titulo',
        defaultColumns: ['titulo', 'categoria', 'fechaPublicacion', '_status'],
        group: 'Noticias',
        livePreview: {
            url: ({ data }) =>
                `${process.env.NEXT_PUBLIC_SERVER_URL ?? 'http://localhost:3000'}/noticias/${data.slug}`,
        },
    },
    access: {
        read: ({ req: { user } }) => {
            if (user) return true
            return { _status: { equals: 'published' } }
        },
    },
    versions: {
        drafts: {
            autosave: { interval: 100 },
            schedulePublish: true,
        },
        maxPerDoc: 50,
    },
    fields: [
        {
            name: 'titulo',
            type: 'text',
            required: true,
        },
        // ── Sidebar ──────────────────────────────────────────────────────────
        {
            name: 'slug',
            type: 'text',
            unique: true,
            index: true,
            required: true,
            admin: {
                position: 'sidebar',
                description: 'URL amigable. Ej: digybot-ia-generativa',
            },
        },
        {
            name: 'categoria',
            type: 'relationship',
            relationTo: 'categorias-noticias',
            required: true,
            maxDepth: 0,
            admin: { position: 'sidebar' },
        },
        {
            name: 'fechaPublicacion',
            label: 'Fecha de publicación',
            type: 'date',
            required: true,
            admin: {
                position: 'sidebar',
                date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMM yyyy' },
            },
        },
        // ── Tabs ─────────────────────────────────────────────────────────────
        {
            type: 'tabs',
            tabs: [
                {
                    label: 'Contenido',
                    fields: [
                        {
                            name: 'imagen',
                            type: 'upload',
                            relationTo: 'media',
                            admin: {
                                description: 'Imagen de portada (recomendado: 1200x630px)',
                            },
                        },
                        {
                            name: 'resumen',
                            type: 'textarea',
                            required: true,
                            admin: {
                                description:
                                    'Descripción breve que aparece en la tarjeta (máx. 200 caracteres)',
                            },
                        },
                        {
                            name: 'contenido',
                            label: 'Cuerpo del artículo',
                            type: 'richText',
                            editor: lexicalEditor({
                                features: [
                                    FixedToolbarFeature(),
                                    InlineToolbarFeature(),
                                    HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4'] }),
                                    BoldFeature(),
                                    ItalicFeature(),
                                    UnderlineFeature(),
                                    StrikethroughFeature(),
                                    SubscriptFeature(),
                                    SuperscriptFeature(),
                                    InlineCodeFeature(),
                                    AlignFeature(),
                                    IndentFeature(),
                                    OrderedListFeature(),
                                    UnorderedListFeature(),
                                    ChecklistFeature(),
                                    BlockquoteFeature(),
                                    LinkFeature(),
                                    HorizontalRuleFeature(),
                                    RelationshipFeature(),
                                    EXPERIMENTAL_TableFeature(),
                                    UploadFeature({
                                        collections: {
                                            media: {
                                                fields: [
                                                    {
                                                        name: 'caption',
                                                        type: 'text',
                                                        label: 'Pie de foto',
                                                    },
                                                    {
                                                        name: 'size',
                                                        type: 'select',
                                                        label: 'Tamaño',
                                                        defaultValue: 'full',
                                                        options: [
                                                            { label: 'Pequeña (25%)', value: 'sm' },
                                                            { label: 'Mediana (50%)', value: 'md' },
                                                            { label: 'Grande (75%)', value: 'lg' },
                                                            {
                                                                label: 'Completa (100%)',
                                                                value: 'full',
                                                            },
                                                        ],
                                                    },
                                                    {
                                                        name: 'alignment',
                                                        type: 'select',
                                                        label: 'Alineación',
                                                        defaultValue: 'center',
                                                        options: [
                                                            { label: 'Izquierda', value: 'left' },
                                                            { label: 'Centro', value: 'center' },
                                                            { label: 'Derecha', value: 'right' },
                                                        ],
                                                    },
                                                ],
                                            },
                                        },
                                    }),
                                    BlocksFeature({
                                        blocks: [
                                            CalloutBlock,
                                            TarjetaBlock,
                                            EstadisticaBlock,
                                            CitaBlock,
                                            VideoBlock,
                                        ],
                                    }),
                                ],
                            }),
                        },
                    ],
                },
            ],
        },
    ],
}
