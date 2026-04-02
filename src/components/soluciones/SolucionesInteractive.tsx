'use client'

import React, { useState } from 'react'
import Link from 'next/link'

const SOLUCIONES = [
    {
        id: '01',
        title: 'Telefonía',
        desc: 'Diferentes soluciones en telefonía que harán que tu negocio crezca a escala nacional y global.',
        detailSubtitle: 'Soluciones de telefonía a escala global',
        shortDesc: 'Expande el mercado de telefonía en México, EE.UU. y el mundo.',
        features: [
            {
                title: 'Números virtuales',
                desc: 'Expanda el mercado, con presencia en México, Estados Unidos y otros países.',
            },
            {
                title: 'Telefonía VOIP',
                desc: 'Servicio de Telefonía por internet para realizar llamadas de manera sencilla y rápida.',
            },
            {
                title: 'Envío de SMS',
                desc: 'Realiza tus campañas de marketing y comunicación a través de SMS.',
            },
        ],
        fullDescription: ``, // Espacio para futura info detallada de telefonía
        action: 'Ver planes',
        href: '/soluciones/telefonia',
        color: '#0ACE3C',
        img: '/soluciones/img-telefonia.png',
        logo: '/soluciones/img-telefonia.png', // Temporary until specific logos are available
    },
    {
        id: '02',
        title: 'Digybot',
        desc: 'Chatea con nuestro Chatbot como si fuera tu mejor amig@ y realiza tus operaciones al instante.',
        detailSubtitle: 'Agentes de IA que venden, atienden y resuelven al instante',
        shortDesc: 'Atención automatizada que realiza operaciones al instante.',
        fullDescription: `
                **La evolución definitiva de la atención corporativa**

                DigyBot no es un simple chatbot de respuestas preconfiguradas; es una avanzada plataforma de Agentes de Inteligencia Artificial con toque humano. Diseñado para entender el contexto profundo de tu negocio, DigyBot es capaz de automatizar hasta el 80% de tus interacciones diarias, triplicar tu capacidad de ventas y operar de forma ininterrumpida 24/7. Dejamos atrás las largas esperas y los leads fríos para dar paso a resoluciones inmediatas, flujos orquestados y datos 100% accionables.

                **Omnicanalidad Real en una Sola Consola**

                Olvídate de saltar entre múltiples sistemas o perder el hilo de una conversación. DigyBot centraliza toda tu operación. Gestiona WhatsApp, WebChat, Telefonía (Voz), Instagram, Email y más, desde un único entorno de trabajo unificado. Donde sea que tu cliente decida escribir o llamar, la experiencia será fluida, contextual y personalizada.

                **Doble Motor de Inteligencia: Texto y Voz**

                Nuestra tecnología se adapta a la naturaleza de cada interacción para ofrecer el máximo valor operativo:

                **Agentes de Voz Inteligentes:** Realizan llamadas con un lenguaje natural sorprendente. Comprenden contextos complejos en tiempo real, son capaces de filtrar clientes, derivar llamadas VIP a tu equipo humano de ventas, cerrar acuerdos o levantar tickets de soporte sin intervención manual.
                **Agentes de Texto Dinámicos:** Responden al instante en cualquier canal escrito. Califican leads, agendan citas, realizan cobranza preventiva y ejecutan seguimientos multicanal con una precisión del 98%.

                **Conocimiento Vivo y Seguridad de Datos**

                La IA de DigyBot no adivina; aprende de ti. Entrenamos a tus agentes utilizando exclusivamente tu información estructurada (documentos, manuales, bases de datos) bajo un entorno de contexto controlado. Esto garantiza que cada respuesta sea consistente, segura y perfectamente alineada con las políticas de tu marca. Además, puedes comenzar a operar de inmediato sin necesidad de código (No-Code), con la libertad de escalar posteriormente mediante flujos de trabajo (Workflows) y conexiones API REST a tu propio CRM.

                **Implementación Ágil: De Cero a Valor en 4 Pasos**

                1.  **Conecta Canales:** Unifica toda tu comunicación entrante y saliente en minutos.
                2.  **Configura la IA:** Sube tus fuentes de conocimiento, define los roles (Ventas, Soporte, Cobranza) y establece las reglas de negocio.
                3.  **Orquesta y Automatiza:** Diseña flujos visuales, disparadores y acciones que conecten a la IA con tu equipo humano.
                4.  **Mide y Escala:** Analiza el rendimiento en tiempo real, optimiza los prompts y despliega nuevos casos de uso con base en datos reales.

                **Resultados que Transforman Negocios**

                El impacto de DigyBot se mide en rentabilidad y eficiencia pura. Las empresas que ya integraron nuestro ecosistema experimentan resultados drásticos desde las primeras semanas:

                **4x** Mayor productividad operativa.
                **-60%** En tiempos de respuesta al cliente.
                **-32%** En costos de operación por contacto.

                **Confiado por Equipos de Alto Rendimiento:**

                Líderes de la industria como Bepensa, Grupo Adamantine y Tecnosinergia ya han revolucionado su infraestructura de atención. Como señala Daniel Nissan, CEO de Tecnosinergia: *"Hemos automatizado más del 70% de la atención en WhatsApp. DigyBot no solo resolvió los tiempos de respuesta, sino que nos ayudó a reactivar contraseñas y pedidos sin intervención humana"*.
        `,
        action: 'Ver planes',
        href: '/soluciones/digybot',
        color: '#079ACD',
        img: '/soluciones/img-digybot.png',
        logo: '/soluciones/img-digybot.png',
    },
    {
        id: '03',
        title: 'Contact Center Cloud',
        desc: 'Acceso simple y completo de la Información de tu negocio desde cualquier lugar. Ahora es posible tener organizada tu fuerza de ventas y atención al clientes de forma ágil y sencilla.',
        detailSubtitle: 'Organiza tu fuerza de ventas y atención al cliente',
        shortDesc: 'Organiza tu fuerza de ventas y atención al cliente.',
        fullDescription: ``, // Espacio para futura info
        action: 'Ver planes',
        href: '/soluciones/contact-center',
        color: '#0ACE9E',
        img: '/soluciones/AdminCallCenter.png',
        logo: '/soluciones/AdminCallCenter.png',
    },
    {
        id: '04',
        title: 'CRM Digyto',
        desc: 'Que sus clientes sean el centro de su negocio, con información al instante sobre desempeño y métricas de su negocio.',
        detailSubtitle: 'Métricas precisas y clientes en el centro de tu negocio',
        shortDesc: 'Métricas precisas y clientes en el centro de tu negocio.',
        fullDescription: ``, // Espacio para futura info
        action: 'Ver planes',
        href: '/soluciones/crm',
        color: '#10B981',
        img: '/soluciones/img-crmdigyto.png',
        logo: '/soluciones/img-crmdigyto.png',
    },
    {
        id: '05',
        title: 'Minería de datos',
        desc: 'Acceso simple y completo de la Información de tu negocio desde cualquier lugar. Ahora es posible tener organizada tu fuerza de ventas y atención al clientes de forma ágil y sencilla.',
        detailSubtitle: 'Información valiosa convertida en decisiones inteligentes',
        shortDesc: 'Información valiosa convertida en decisiones inteligentes.',
        fullDescription: ``, // Espacio para futura info
        action: 'Ver planes',
        href: '/soluciones/mineria-de-datos',
        color: '#3B82F6',
        img: '/soluciones/img-mineria.png',
        logo: '/soluciones/img-mineria.png',
    },
]

export default function SolucionesInteractive() {
    const [activeIndex, setActiveIndex] = useState(0)

    const handleNext = () => {
        setActiveIndex((prev) => (prev + 1) % SOLUCIONES.length)
    }

    const handlePrev = () => {
        setActiveIndex((prev) => (prev - 1 + SOLUCIONES.length) % SOLUCIONES.length)
    }

    return (
        <section className="relative w-full bg-transparent flex flex-col items-center justify-start overflow-hidden pb-10">
            <div className="absolute inset-0 pointer-events-none -z-10" />
            {/* Carrusel Infinito */}
            <div className="relative w-full h-[28rem] md:h-[30rem] overflow-hidden shrink-0 mt-0 perspective-[1000px] mb-8">
                {SOLUCIONES.map((sol, i) => {
                    let offset = i - activeIndex
                    if (offset > 2) offset -= 5
                    if (offset < -2) offset += 5

                    const absOffset = Math.abs(offset)
                    const isCenter = offset === 0

                    return (
                        <div
                            key={`card-${i}`}
                            className="absolute top-1/2 left-1/2 w-[22rem] h-[28rem] transition-all duration-[600ms] ease-out will-change-transform"
                            style={{
                                transform: `translate(calc(-50% + ${offset * 18.5}rem), -50%) scale(${isCenter ? 1.05 : 1 - absOffset * 0.15})`,
                                zIndex: 10 - absOffset,
                                opacity: isCenter ? 1 : 1 - absOffset * 0.45,
                                pointerEvents: isCenter ? 'auto' : 'none',
                                filter: 'none',
                            }}
                        >
                            <div
                                className="group w-full h-full flex flex-col items-center px-6 py-6 transition-all overflow-hidden relative"
                                style={{
                                    clipPath: `polygon(
                                    0 24px, 2px 10px, 10px 2px, 24px 0, 
                                    calc(100% - 24px) 0, calc(100% - 10px) 2px, calc(100% - 2px) 10px, 100% 24px, 
                                    100% calc(100% - 80px),
                                    calc(100% - 4px) calc(100% - 66px), calc(100% - 14px) calc(100% - 60px), calc(100% - 26px) calc(100% - 58px),
                                    calc(100% - 70px) calc(100% - 58px),
                                    calc(100% - 84px) calc(100% - 56px), calc(100% - 94px) calc(100% - 50px), calc(100% - 98px) calc(100% - 38px),
                                    calc(100% - 98px) calc(100% - 20px),
                                    calc(100% - 100px) calc(100% - 10px), calc(100% - 108px) calc(100% - 2px), calc(100% - 120px) 100%,
                                    24px 100%, 10px calc(100% - 2px), 2px calc(100% - 10px), 0 calc(100% - 24px)
                                )`,
                                    backgroundColor: '#0d2238',
                                    backgroundImage:
                                        'linear-gradient(160deg, #10263c 0%, #06101c 100%)',
                                }}
                            >
                                <div className="flex w-full items-center justify-start gap-4 mb-4 mt-2 px-2">
                                    <div className="relative w-10 h-10 flex flex-col items-center justify-center shrink-0 rounded-lg overflow-hidden backdrop-blur-sm p-1">
                                        <img
                                            src={sol.logo}
                                            alt={`Icono ${sol.title}`}
                                            className="w-full h-full object-contain"
                                        />
                                    </div>
                                    <span className="text-[1.65rem] font-bold font-nunito tracking-normal bg-gradient-to-r from-[#0ACE9E] to-[#079ACD] bg-clip-text text-transparent">
                                        {sol.title}
                                    </span>
                                </div>

                                <div className="relative w-[10rem] h-[10rem] rounded-full mt-2 mb-4 shrink-0 flex items-center justify-center">
                                    <div
                                        className="absolute inset-0 rounded-full opacity-[0.85]"
                                        style={{
                                            background: `linear-gradient(135deg, #A7F3D0 0%, ${sol.color} 100%)`,
                                        }}
                                    />
                                    <div className="absolute inset-[3px] rounded-full bg-[#E2E8F0] opacity-30 shadow-inner" />
                                    <img
                                        src={sol.img}
                                        alt={sol.title}
                                        className="relative z-10 w-[75%] h-[75%] object-contain drop-shadow-[0_8px_15px_rgba(0,0,0,0.3)] transform transition-transform duration-500 ease-out group-hover:scale-110"
                                        draggable={false}
                                    />
                                </div>

                                <p className="text-zinc-300 text-sm text-center px-2 mt-1 mb-4 leading-snug line-clamp-3">
                                    {sol.shortDesc}
                                </p>

                                <div className="absolute bottom-6 left-6 flex">
                                    <Link
                                        href={sol.href}
                                        className="px-[1.2rem] py-[0.55rem] rounded-full font-extrabold text-[12px] uppercase tracking-wider text-[#041221] shadow-[0_8px_20px_rgba(0,0,0,0.3)] whitespace-nowrap hover:scale-105 hover:shadow-[0_10px_25px_rgba(0,0,0,0.4)] transition-all"
                                        style={{
                                            background: `linear-gradient(110deg, #67E8F9 0%, ${sol.color} 100%)`,
                                        }}
                                    >
                                        {sol.action}
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )
                })}

                <div className="absolute top-1/2 -translate-y-1/2 w-full flex items-center justify-between px-4 md:px-12 z-20 pointer-events-none">
                    <button
                        onClick={handlePrev}
                        className="pointer-events-auto w-12 h-12 lg:w-14 lg:h-14 rounded-full border border-slate-300 dark:border-zinc-700 bg-white/90 dark:bg-zinc-900/80 shadow-[0_10px_30px_rgba(0,0,0,0.2)] backdrop-blur flex flex-col items-center justify-center text-slate-700 dark:text-zinc-200 hover:border-transparent hover:bg-gradient-to-r hover:from-[#0ACE3C] hover:to-[#079ACD] hover:text-white transition-all duration-300 ease-out active:scale-95"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2.5}
                                d="M15 19l-7-7 7-7"
                            />
                        </svg>
                    </button>
                    <button
                        onClick={handleNext}
                        className="pointer-events-auto w-12 h-12 lg:w-14 lg:h-14 rounded-full border border-slate-300 dark:border-zinc-700 bg-white/90 dark:bg-zinc-900/80 shadow-[0_10px_30px_rgba(0,0,0,0.2)] backdrop-blur flex flex-col items-center justify-center text-slate-700 dark:text-zinc-200 hover:border-transparent hover:bg-gradient-to-r hover:from-[#0ACE3C] hover:to-[#079ACD] hover:text-white transition-all duration-300 ease-out active:scale-95"
                    >
                        <svg
                            className="w-6 h-6 ml-0.5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2.5}
                                d="M9 5l7 7-7 7"
                            />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Subtítulos */}
            <div className="relative w-full flex-grow mt-6 md:mt-10 px-6 h-auto">
                <div className="relative w-full max-w-4xl mx-auto pb-20">
                    {SOLUCIONES.map((sol, i) => {
                        const isActive = i === activeIndex
                        return (
                            <div
                                key={`text-${i}`}
                                className="flex flex-col justify-start transition-all duration-[600ms] ease-out will-change-transform"
                                style={{
                                    opacity: isActive ? 1 : 0,
                                    transform: `translateY(${isActive ? '0px' : '30px'})`,
                                    pointerEvents: isActive ? 'auto' : 'none',
                                    zIndex: isActive ? 10 : 0,
                                    position: isActive ? 'relative' : 'absolute',
                                    visibility: isActive ? 'visible' : 'hidden',
                                    top: 0,
                                    left: 0,
                                    right: 0,
                                }}
                            >
                                <div className="flex flex-col items-center justify-center text-center w-full mb-8 lg:mb-12">
                                    <p className="uppercase font-extrabold font-nunito text-base md:text-xl tracking-[0.4em] mb-4 bg-gradient-to-r from-[#0ACE9E] to-[#079ACD] bg-clip-text text-transparent">
                                        {sol.title}
                                    </p>
                                    <h3 className="text-3xl md:text-4xl lg:text-5xl font-black font-nunito tracking-tight text-slate-800 dark:text-zinc-100 max-w-4xl leading-tight">
                                        {/* Utiliza 'detailSubtitle' si existe, sino usa 'desc' como respaldo */}
                                        {sol.detailSubtitle || sol.desc}
                                    </h3>
                                </div>

                                <div className="w-full max-w-4xl mx-auto px-4 md:px-0 text-left">
                                    <div className="prose prose-lg dark:prose-invert text-2xl max-w-none text-slate-600 dark:text-zinc-400 font-medium leading-relaxed text-justify mb-10 space-y-4">
                                        {(sol.fullDescription || sol.desc)
                                            .split('\n\n')
                                            .map((paragraph, index) => {
                                                // Parsear **texto** para negritas de tipo markdown
                                                const parts = paragraph.split(/(\*\*.*?\*\*)/g)
                                                return (
                                                    <p key={index}>
                                                        {parts.map((part, pIdx) => {
                                                            if (
                                                                part.startsWith('**') &&
                                                                part.endsWith('**')
                                                            ) {
                                                                return (
                                                                    <strong
                                                                        key={pIdx}
                                                                        className="text-slate-800 dark:text-zinc-200 font-bold"
                                                                    >
                                                                        {part.slice(2, -2)}
                                                                    </strong>
                                                                )
                                                            }
                                                            return part
                                                        })}
                                                    </p>
                                                )
                                            })}
                                    </div>
                                </div>

                                {sol.features && sol.features.length > 0 && (
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mt-2 max-w-4xl mx-auto text-left w-full px-4 md:px-0 pb-12">
                                        {sol.features.map((feature, idx) => (
                                            <div
                                                key={idx}
                                                className="flex flex-col items-start bg-slate-50 dark:bg-zinc-800/50 p-4 rounded-xl border border-slate-100 dark:border-zinc-800 transition-colors duration-300 hover:border-slate-300 dark:hover:border-zinc-600"
                                            >
                                                <span className="font-bold text-sm lg:text-base text-slate-800 dark:text-zinc-300 mb-1 flex items-center gap-2">
                                                    <div
                                                        className="w-2 h-2 rounded-full shrink-0"
                                                        style={{ backgroundColor: sol.color }}
                                                    />
                                                    {feature.title}
                                                </span>
                                                <span className="text-sm text-slate-500 dark:text-zinc-400 leading-snug">
                                                    {feature.desc}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
