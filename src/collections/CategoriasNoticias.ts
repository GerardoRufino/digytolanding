import type { CollectionConfig } from 'payload'

export const CategoriasNoticias: CollectionConfig = {
    slug: 'categorias-noticias',
    admin: {
        useAsTitle: 'nombre',
        defaultColumns: ['nombre', 'color'],
        group: 'Noticias',
    },
    access: {
        read: () => true,
    },
    fields: [
        {
            name: 'nombre',
            type: 'text',
            required: true,
        },
        {
            name: 'color',
            label: 'Color (hex)',
            type: 'text',
            defaultValue: '#079ACD',
            admin: {
                description: 'Color en formato hexadecimal. Ej: #079ACD, #0ACE9E',
            },
        },
    ],
}
