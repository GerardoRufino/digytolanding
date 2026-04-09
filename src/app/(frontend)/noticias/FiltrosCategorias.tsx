'use client'

import { useRouter, useSearchParams } from 'next/navigation'

interface Categoria {
    id: string
    nombre: string
    color: string
}

export function FiltrosCategorias({ categorias }: { categorias: Categoria[] }) {
    const router = useRouter()
    const searchParams = useSearchParams()
    const activa = searchParams.get('categoria') ?? 'todas'

    function seleccionar(id: string) {
        const params = new URLSearchParams(searchParams.toString())
        if (id === 'todas') {
            params.delete('categoria')
        } else {
            params.set('categoria', id)
        }
        router.push(`/noticias?${params.toString()}`)
    }

    return (
        <div className="flex flex-wrap justify-center gap-3 mb-12">
            <button
                onClick={() => seleccionar('todas')}
                className={`text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full border transition-all duration-200 cursor-pointer ${
                    activa === 'todas'
                        ? 'bg-[#0D1B3E] text-white border-[#0D1B3E] dark:bg-white dark:text-[#0D1B3E] dark:border-white'
                        : 'bg-transparent text-slate-500 border-zinc-200 dark:border-zinc-700 dark:text-zinc-400 hover:border-[#079ACD] hover:text-[#079ACD]'
                }`}
            >
                Todas
            </button>
            {categorias.map((cat) => (
                <button
                    key={cat.id}
                    onClick={() => seleccionar(cat.id)}
                    className="text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full border transition-all duration-200 cursor-pointer"
                    style={
                        activa === cat.id
                            ? { background: cat.color, color: '#fff', borderColor: cat.color }
                            : {
                                  background: 'transparent',
                                  color: cat.color,
                                  borderColor: cat.color + '55',
                              }
                    }
                >
                    {cat.nombre}
                </button>
            ))}
        </div>
    )
}
