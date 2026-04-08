import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

const PRODUCTOS = [
    {
        slug: 'digybot',
        titulo: 'DigyBot',
        logoText: '/img/home/logos/digybot_text.png',
        headerIcon: null,
        logoIcon: '/img/home/logos/digybot.png',
        desc: 'Tu asistente inteligente 24/7. Automatiza la atención al cliente, califica leads y cierra más ventas sin intervención humana.',
        cta: 'Ver planes',
        href: '/soluciones',
        glowColor: '#0ACE3C',
    },
    {
        slug: 'digyconta',
        titulo: 'DigyConta',
        logoText: null,
        headerIcon: '/img/home/logos/digyconta.png',
        logoIcon: '/img/home/logos/digyconta.png',
        desc: 'Automatiza tu cumplimiento fiscal. Gestiona facturas, declaraciones y reportes con precisión sin errores manuales.',
        cta: 'Ver planes',
        href: '/soluciones',
        glowColor: '#079ACD',
    },
    {
        slug: 'digyto-3c',
        titulo: 'Digyto 3C',
        logoText: null,
        headerIcon: '/img/home/logos/3c.png',
        logoIcon: '/img/home/logos/3c.png',
        desc: 'Potencia tu Contact Center omnicanal. Integra voz, chat y canales digitales en una sola plataforma inteligente.',
        cta: 'Ver planes',
        href: '/soluciones',
        glowColor: '#0ACE9E',
    },
    {
        slug: 'crms',
        titulo: 'CRMs',
        logoText: null,
        headerIcon: '/img/home/logos/crm.png',
        logoIcon: '/img/home/logos/crm.png',
        desc: 'Gestiona tus clientes y pipeline de ventas con un CRM diseñado para equipos de alto rendimiento.',
        cta: 'Ver planes',
        href: '/soluciones',
        glowColor: '#7C3AED',
    },
]

export default function EcosistemasSection() {
    return (
        <>
            <style>{`
            .producto-card {
                transition: transform 0.3s ease, box-shadow 0.3s ease;
            }
            .producto-card:hover {
                transform: translateY(-10px);
            }
        `}</style>
            <section className="relative py-20 px-6 md:px-10 overflow-hidden">
                {/* Ambient glow */}
                <div
                    className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-200 h-80 rounded-full opacity-10 blur-3xl"
                    style={{
                        background:
                            'radial-gradient(ellipse, #079ACD 0%, #0ACE3C 60%, transparent 100%)',
                    }}
                />

                <div className="relative max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-14">
                        <p className="uppercase font-extrabold font-nunito text-sm tracking-[0.45em] bg-linear-to-r from-[#0ACE9E] to-[#079ACD] bg-clip-text text-transparent mb-4">
                            Nuestras Soluciones
                        </p>
                        <h2 className="font-nunito font-black text-4xl sm:text-5xl text-slate-800 dark:text-zinc-100 leading-tight">
                            Las plataformas que{' '}
                            <span
                                className="bg-clip-text text-transparent"
                                style={{
                                    backgroundImage:
                                        'linear-gradient(135deg, #0ACE3C 10%, #079ACD 100%)',
                                }}
                            >
                                impulsan tu negocio.
                            </span>
                        </h2>
                        <div
                            className="h-1 w-20 rounded-full mx-auto mt-6"
                            style={{ background: 'linear-gradient(to right, #0ACE3C, #079ACD)' }}
                        />
                    </div>

                    {/* Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center">
                        {PRODUCTOS.map((p) => (
                            <div
                                key={p.slug}
                                className="producto-card group relative w-full flex flex-col items-center text-center rounded-3xl p-7"
                                style={{
                                    backgroundImage: 'url(/img/home/bg_atombio.png)',
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                    boxShadow: `0 2px 0px 0 ${p.glowColor}55 inset, 0 -1px 0px 0 rgba(255,255,255,0.04) inset, 0 8px 40px -8px ${p.glowColor}33, 0 1px 0 0 rgba(255,255,255,0.10)`,
                                    border: `1px solid ${p.glowColor}33`,
                                }}
                            >
                                {/* Logo con texto — arriba */}
                                <div className="mb-6 h-9 flex items-center justify-center">
                                    {p.logoText ? (
                                        <Image
                                            src={p.logoText}
                                            alt={p.titulo}
                                            width={130}
                                            height={36}
                                            className="object-contain"
                                            style={{ width: 130, height: 'auto' }}
                                        />
                                    ) : p.headerIcon ? (
                                        <div className="flex items-center gap-2.5">
                                            <div className="relative w-8 h-8 shrink-0">
                                                <Image
                                                    src={p.headerIcon}
                                                    alt={p.titulo}
                                                    fill
                                                    sizes="32px"
                                                    className="object-contain"
                                                />
                                            </div>
                                            <span
                                                className="font-nunito font-black text-2xl"
                                                style={{ color: '#FDFCFC' }}
                                            >
                                                {p.titulo}
                                            </span>
                                        </div>
                                    ) : (
                                        <span
                                            className="font-nunito font-black text-2xl"
                                            style={{ color: '#FDFCFC' }}
                                        >
                                            {p.titulo}
                                        </span>
                                    )}
                                </div>

                                {/* Ícono en círculo */}
                                <div
                                    className="relative w-52 h-52 rounded-full mb-7 flex items-center justify-center overflow-hidden mt-6"
                                    style={
                                        p.slug === 'digybot'
                                            ? {}
                                            : {
                                                  background: `radial-gradient(circle, ${p.glowColor}22 0%, #112236 70%)`,
                                                  boxShadow: `0 0 40px 10px ${p.glowColor}22`,
                                              }
                                    }
                                >
                                    <Image
                                        src={p.logoIcon}
                                        alt={p.titulo}
                                        fill
                                        sizes="208px"
                                        className={`object-contain ${p.slug === 'digybot' ? 'p-0' : p.slug === 'digyconta' ? 'p-12' : 'p-10'}`}
                                        style={
                                            p.slug === 'digyto-3c' || p.slug === 'crms'
                                                ? { transform: 'translateY(16px)' }
                                                : {}
                                        }
                                    />
                                </div>

                                {/* Description */}
                                <p className="text-white text-base leading-relaxed flex-1 mb-8 px-1 mt-3">
                                    {p.desc}
                                </p>

                                {/* CTA button */}
                                <Link
                                    href={p.href}
                                    className="inline-flex items-center justify-center px-7 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-200 hover:bg-white/10"
                                    style={{
                                        border: `1.5px solid ${p.glowColor}`,
                                        color: p.glowColor,
                                        letterSpacing: '0.12em',
                                    }}
                                >
                                    {p.cta}
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}
