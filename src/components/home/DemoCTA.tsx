'use client'

import React, { useRef } from 'react'

export default function DemoCTA() {
    const nameRef = useRef<HTMLInputElement>(null)
    const phoneRef = useRef<HTMLInputElement>(null)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        const phone = phoneRef.current?.value?.trim()
        if (!phone) return
        // Intenta iniciar llamada con el número proporcionado
        window.location.href = `tel:${phone}`
    }

    return (
        <section className="relative w-full py-20 md:py-24 px-6 md:px-12 lg:px-20 bg-transparent">
            <div className="absolute inset-0 pointer-events-none" />

            <div className="relative w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                <div className="lg:col-span-4 space-y-4">
                    <p className="uppercase font-extrabold font-nunito text-base md:text-xl tracking-[0.5em] bg-gradient-to-r from-[#0ACE9E] to-[#079ACD] bg-clip-text text-transparent">
                        Agenda tu llamada
                    </p>
                    <h2 className="text-4xl md:text-5xl font-extrabold font-nunito text-slate-900 dark:text-zinc-50 leading-[1.05]">
                        Hablemos hoy mismo
                    </h2>
                    <p className="text-lg md:text-xl text-slate-700 dark:text-zinc-200 max-w-2xl leading-relaxed">
                        Déjanos tu nombre y número. Te llamamos para activar tu demo y resolver tus
                        dudas.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="lg:col-span-8 w-full flex flex-col gap-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <label className="group relative flex flex-col gap-2 text-sm font-semibold uppercase tracking-[0.25em] text-slate-500 dark:text-slate-200">
                            Nombre
                            <input
                                ref={nameRef}
                                type="text"
                                name="name"
                                required
                                placeholder="Ingresa tu nombre"
                                autoComplete="off"
                                className="w-full bg-transparent border-b-2 border-slate-900 dark:border-white/70 px-0 pb-3 text-lg text-slate-900 dark:text-zinc-50 focus:outline-none focus:border-[#079ACD] transition-colors duration-200"
                            />
                            <span className="pointer-events-none absolute inset-x-0 -bottom-0.5 h-0.5 bg-gradient-to-r from-[#0ACE3C] via-[#079ACD] to-[#0ACE9E] scale-x-0 origin-left transition-transform duration-300 ease-out group-focus-within:scale-100" />
                        </label>

                        <label className="group relative flex flex-col gap-2 text-sm font-semibold uppercase tracking-[0.25em] text-slate-500 dark:text-slate-200">
                            Número telefónico
                            <input
                                ref={phoneRef}
                                type="tel"
                                name="phone"
                                required
                                placeholder="Ej. +52 55 1234 5678"
                                autoComplete="off"
                                className="w-full bg-transparent border-b-2 border-slate-900 dark:border-white/70 px-0 pb-3 text-lg text-slate-900 dark:text-zinc-50 focus:outline-none focus:border-[#079ACD] transition-colors duration-200"
                            />
                            <span className="pointer-events-none absolute inset-x-0 -bottom-0.5 h-0.5 bg-gradient-to-r from-[#0ACE3C] via-[#079ACD] to-[#0ACE9E] scale-x-0 origin-left transition-transform duration-300 ease-out group-focus-within:scale-100" />
                        </label>
                    </div>

                    <div className="flex items-center justify-center">
                        <button
                            type="submit"
                            className="group relative inline-flex items-center justify-center gap-3 px-12 py-4 font-extrabold uppercase tracking-[0.18em] text-white transition-all duration-200 hover:scale-[1.02] hover:shadow-2xl"
                            style={{
                                background: 'linear-gradient(135deg, #0A7FBC 0%, #0c92d9 100%)',
                                borderRadius: '20px 50px 50px 20px',
                                boxShadow: '0 12px 44px -10px rgba(10, 127, 188, 0.45)',
                            }}
                        >
                            <span className="relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 border border-white/25 shadow-inner">
                                <svg
                                    className="w-5 h-5 transition-transform group-hover:rotate-6"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2.2}
                                        d="M15 8l5 4-5 4M4 12h16"
                                    />
                                </svg>
                            </span>
                            <span>Llamar</span>
                        </button>
                    </div>
                </form>
            </div>
        </section>
    )
}
