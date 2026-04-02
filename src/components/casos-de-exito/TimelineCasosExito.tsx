'use client'

import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'

gsap.registerPlugin(ScrollTrigger)

const HISTORIAS = [
    {
        id: 'historia-telefonia',
        clientName: 'BEPENSA',
        logo: '/img/nosotros/clientes/bepensa.png',
        logoInitial: 'G',
        title: 'El motor tecnológico detrás de $1.5 billones de dólares.',
        tagline: 'SECTOR FINANCIERO',
        desc: `**El Desafío: Coordinación Masiva en 20 Países**

        Ascendancy Fund es un titán en el sector de servicios financieros, gestionando un portafolio superior a los US $1.5 billones de dólares. Su operación diaria implica supervisar el desempeño de administradores primarios y asegurar el cumplimiento de pautas operativas en toda la región de LATAM y el Caribe.

        El reto era monumental: gestionar la recuperación de cartera de más de 600,000 clientes diarios distribuidos en más de 20 países. La complejidad radicaba en centralizar toda esa información dispersa y, simultáneamente, poseer la capacidad técnica para ejecutar estrategias de contacto masivo (llamadas, SMS y correos) respetando los parámetros legales y operativos de cada nación.

        Nuestra Solución: El Ecosistema Digyto 3C

        En Digyto, diseñamos e implementamos una arquitectura de alto rendimiento basada en nuestra solución en la nube Diyto 3C, soportada íntegramente por la infraestructura de Amazon Web Services (AWS). El objetivo fue crear un centro de mando unificado que ofreciera una visión 360° del cliente, permitiendo una gestión de información online en tiempo real.

        Integramos un sistema de marcación predictiva de última generación para llamadas masivas, junto con motores de envío automatizado de SMS y correos electrónicos. Esta omnicanalidad permitió a Ascendancy no solo contactar a sus clientes, sino generar promesas de pago vinculadas directamente a su base de datos, optimizando la recuperación de activos de manera sin precedentes.

        Arquitectura de Ingeniería y Resultados

        Para garantizar una disponibilidad del 99.9% y una latencia mínima en las comunicaciones internacionales, desplegamos una infraestructura robusta utilizando:
        • Cómputo y Lógica: Amazon EC2 y AWS Lambda para procesos sin servidor.
        • Base de Datos y Almacenamiento: Amazon RDS y S3 para la gestión masiva de datos financieros.
        • Redes y Seguridad: VPC, Route 53 y Amazon SES para el envío seguro de comunicaciones.

        El Impacto

        Gracias a esta transformación digital, Ascendancy Fund logró romper las barreras geográficas, centralizando la operación de 20 países en una sola plataforma. El resultado fue una mejora drástica en la eficiencia operativa, una visión clara del rendimiento de sus carteras y la capacidad técnica para escalar su comunicación al ritmo de un mercado global.`,
        features: [],
        action: 'Ver historia completa',
        color: '#0ACE3C',
    },
    {
        id: 'historia-digybot',
        clientName: 'ADAMANTINE',
        logo: '/img/nosotros/clientes/adamantine.png',
        logoInitial: 'F',
        title: 'Resolución al Instante',
        tagline: 'Atención 24/7 automatizada',
        desc: `**El Desafío de Atención Continua**

        Transforma la experiencia de tus clientes. Nuestro Chatbot impulsado por inteligencia artificial conversa como un experto y permite realizar transacciones y consultas al instante independientemente del horario o complejidad.

        Desarrollo de Solución Automatizada

        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.

        Procesamiento y Comprensión del Lenguaje

        At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.

        Resultados en la Conversión y Soporte

        Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed consequuntur.`,
        features: [
            { title: 'IA Conversacional', desc: 'Entiende contexto, intenciones y emociones.' },
            {
                title: 'Omnicanalidad',
                desc: 'Integración fluida con WhatsApp, Web y Redes Sociales.',
            },
            {
                title: 'Operaciones en tiempo real',
                desc: 'Toma de pedidos, reservas y soporte 24/7.',
            },
        ],
        action: 'Ver historia completa',
        color: '#079ACD',
    },
    {
        id: 'historia-cloud',
        clientName: 'PRECCS',
        logo: '/img/nosotros/clientes/preccs.png',
        logoInitial: 'S',
        title: 'Central Telefónica Escalable',
        tagline: 'Gestión total de tu equipo',
        desc: `**El Reto de la Comunicación Unificada**

        Organiza tu fuerza de ventas y tu equipo de atención al cliente de forma ágil. Accede a las métricas e información completa de tu negocio desde cualquier lugar del mundo y con total transparencia en la gestión.

        Arquitectura de Escalabilidad

        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.

        Despliegue y Monitoreo

        Donec ullamcorper nulla non metus auctor fringilla. Nulla vitae elit libero, a pharetra augue. Duis mollis, est non commodo luctus, nisi erat porttitor ligula, eget lacinia odio sem nec elit.

        El Impacto

        Cras mattis consectetur purus sit amet fermentum. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vivamus sagittis lacus vel augue laoreet rutrum faucibus auctor.`,
        features: [
            {
                title: 'Monitoreo en vivo',
                desc: 'Supervisa llamadas y métricas de agentes al instante.',
            },
            {
                title: 'Enrutamiento Inteligente',
                desc: 'Dirige la llamada al agente más capacitado.',
            },
        ],
        action: 'Ver historia completa',
        color: '#0ACE9E',
    },
    {
        id: 'historia-crm',
        clientName: 'ZERO ACNE MEDICS',
        logo: '/img/nosotros/clientes/zero.png',
        logoInitial: 'A',
        title: 'Ventas y Embudo Optimizados',
        tagline: 'El cliente en el centro',
        desc: `**El Desafío de Retención de Clientes**

        Potencia tus ventas manteniendo la información de cada prospecto y cliente al alcance de un clic. Automatiza el seguimiento y no pierdas ninguna oportunidad de cierre en todo el proceso comercial.

        Ecosistema y Automatización

        Maecenas sed diam eget risus varius blandit sit amet non magna. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.

        Métricas y Conversión

        Donec id elit non mi porta gravida at eget metus. Sed posuere consectetur est at lobortis. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.

        Impacto Inmediato

        Maecenas faucibus mollis interdum. Aenean lacinia bibendum nulla sed consectetur. Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus.`,
        features: [
            {
                title: 'Embudos de Venta',
                desc: 'Visualiza en qué etapa se encuentra cada prospecto.',
            },
            { title: 'Automatización de Tareas', desc: 'Recordatorios y correos automatizados.' },
            {
                title: 'Métricas de Desempeño',
                desc: 'Conoce tu ROI y el rendimiento de tus vendedores.',
            },
        ],
        action: 'Ver historia completa',
        color: '#10B981',
    },
]

export default function TimelineCasosExito() {
    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Animación del Hero de Soluciones
            gsap.fromTo(
                '.hero-title-line',
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 1, stagger: 0.14, ease: 'expo.out' },
            )
            gsap.fromTo(
                '.hero-desc',
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.8, delay: 0.4, ease: 'expo.out' },
            )

            // ANIMACIÓN PIN Y SCRUB (Estilo timeline)
            const listItems = gsap.utils.toArray('.nav-item') as HTMLElement[]
            const slides = gsap.utils.toArray('.historia-slide') as HTMLElement[]
            const fill = containerRef.current?.querySelector('.timeline-fill') as HTMLElement

            if (listItems.length > 0 && slides.length > 0) {
                // Configurar Timeline con ScrollTrigger Pin y Scrub
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: '.pin-section',
                        start: 'top top',
                        end: '+=' + listItems.length * 150 + '%', // Ajustado a 150% por slide (equilibrado)
                        pin: true,
                        scrub: 1,
                    },
                })
                if (fill) {
                    gsap.set(fill, {
                        scaleY: 1 / listItems.length,
                        transformOrigin: 'top left',
                    })
                }

                listItems.forEach((item, i) => {
                    const previousItem = listItems[i - 1]

                    const titleContainer = item.querySelector('.nav-title') as HTMLElement
                    const titleInactive = item.querySelector('.title-inactive') as HTMLElement
                    const titleActive = item.querySelector('.title-active') as HTMLElement

                    let prevTitleContainer: Element | null = null
                    let prevTitleInactive: Element | null = null
                    let prevTitleActive: Element | null = null

                    if (previousItem) {
                        prevTitleContainer = previousItem.querySelector('.nav-title')
                        prevTitleInactive = previousItem.querySelector('.title-inactive')
                        prevTitleActive = previousItem.querySelector('.title-active')
                    }

                    if (previousItem) {
                        tl.to(titleContainer, { scale: 1.1, x: -10, duration: 0.5 }, i)
                            .to(titleActive, { autoAlpha: 1, duration: 0.5 }, '<')
                            .to(titleInactive, { autoAlpha: 0, duration: 0.5 }, '<')
                            .to(slides[i], { autoAlpha: 1, y: 0, duration: 0.5 }, '<')
                            .to(prevTitleContainer, { scale: 1, x: 0, duration: 0.5 }, '<')
                            .to(prevTitleActive, { autoAlpha: 0, duration: 0.5 }, '<')
                            .to(prevTitleInactive, { autoAlpha: 1, duration: 0.5 }, '<')
                            .to(slides[i - 1], { autoAlpha: 0, y: '-=40', duration: 0.5 }, '<')
                    } else {
                        gsap.set(titleContainer, { scale: 1.1, x: -10 })
                        gsap.set(titleActive, { autoAlpha: 1 })
                        gsap.set(titleInactive, { autoAlpha: 0 })
                        gsap.set(slides[i], { autoAlpha: 1, y: 0 })
                        gsap.set(slides.slice(1), { autoAlpha: 0, y: 40 })
                    }

                    tl.to(
                        slides[i],
                        {
                            y: () => {
                                const slideEl = slides[i]
                                const contentHeight = slideEl.offsetHeight || slideEl.scrollHeight
                                const offsetTop = slideEl.offsetTop
                                const viewportHeight = window.innerHeight
                                const maxDistance = contentHeight + offsetTop - viewportHeight + 100
                                return maxDistance > 0 ? -maxDistance : 0
                            },
                            ease: 'none',
                            duration: 0.5,
                        },
                        i + 0.5,
                    )

                    item.addEventListener('click', () => {
                        const st = tl.scrollTrigger
                        if (st) {
                            const targetTime = i === 0 ? 0.5 : i + 0.75
                            const progress = targetTime / tl.duration()
                            const scrollPos = st.start + (st.end - st.start) * progress
                            window.scrollTo({ top: scrollPos, behavior: 'smooth' })
                        }
                    })
                })

                // Reducimos el tiempo de "pausa" al final de la línea de tiempo para evitar el espacio vacío
                tl.to({}, { duration: 0.15 })

                if (fill) {
                    tl.to(
                        fill,
                        {
                            scaleY: 1,
                            transformOrigin: 'top left',
                            ease: 'none',
                            duration: tl.duration(),
                        },
                        0,
                    )
                }
            }
        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        <div ref={containerRef} className="relative z-10 w-full overflow-hidden pb-24">
            <section className="relative pt-40 pb-20 px-6 lg:px-16 flex flex-col items-center justify-center text-center min-h-[50vh]">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] bg-[#0ACE3C] opacity-[0.07] blur-[120px] rounded-full pointer-events-none" />

                <div className="mb-8 lg:mb-10 w-full flex flex-col items-center justify-center text-center">
                    <p className="hero-title-line uppercase font-extrabold font-nunito text-base md:text-xl tracking-[0.5em] bg-linear-to-r from-[#0ACE9E] to-[#079ACD] bg-clip-text text-transparent">
                        Nuestro Impacto
                    </p>
                    <h1 className="hero-title-line text-4xl md:text-5xl lg:text-6xl font-extrabold font-nunito tracking-tight text-slate-800 dark:text-zinc-100 leading-tight mt-3 max-w-4xl">
                        Historias que inspiran
                    </h1>
                </div>
                <p className="hero-desc text-xl md:text-xl text-slate-600 dark:text-zinc-400 max-w-2xl leading-relaxed inline-block">
                    Más que software, construimos relaciones de éxito. Explora los proyectos donde
                    hemos transformado grandes visiones en realidades digitales escalables y
                    rentables.
                </p>
            </section>

            <section className="pin-section w-full h-screen flex flex-col justify-center items-center relative overflow-hidden bg-transparent">
                <div className="content w-full h-[90vh] -translate-y-8 lg:-translate-y-12 max-w-[2000px] mx-auto px-6 lg:px-16 flex items-center relative gap-8 lg:gap-16">
                    <div className="w-[30%] hidden lg:flex lg:w-[25%] xl:w-[20%] relative flex-col justify-center h-full pr-8">
                        <div className="absolute right-0 top-[10%] bottom-[10%] w-[8px] bg-slate-200 dark:bg-zinc-800 rounded-full" />
                        <div className="timeline-fill absolute right-0 top-[10%] w-[8px] h-[80%] bg-gradient-to-b from-[#0ACE9E] to-[#079ACD] rounded-full origin-top" />

                        <ul className="list w-full flex flex-col justify-evenly h-[80%] m-0 p-0 z-10 text-right pr-6 md:pr-10">
                            {HISTORIAS.map((hist, i) => (
                                <li
                                    key={`nav-${hist.id}`}
                                    className="nav-item relative flex flex-col justify-center cursor-pointer items-end transition-transform hover:scale-105 active:scale-95 duration-200"
                                >
                                    <div className="nav-title transition-all origin-right relative">
                                        {/* Capa Inactiva: Gris Elegante */}
                                        <h4 className="title-inactive font-extrabold font-nunito uppercase tracking-[0.2em] text-xs md:text-sm text-slate-400 dark:text-zinc-600">
                                            {hist.clientName}
                                        </h4>
                                        {/* Capa Activa: Degradado Corporativo */}
                                        <h4 className="title-active absolute top-0 right-0 font-extrabold font-nunito uppercase tracking-[0.2em] text-xs md:text-sm bg-gradient-to-r from-[#0ACE9E] to-[#079ACD] bg-clip-text text-transparent opacity-0 whitespace-nowrap">
                                            {hist.clientName}
                                        </h4>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* ── LADO DERECHO: CONTENIDO SLIDES (75%) ── */}
                    <div
                        className="right w-full lg:w-[75%] xl:w-[80%] h-full relative"
                        style={{ perspective: '1000px' }}
                    >
                        {HISTORIAS.map((hist, i) => (
                            <div
                                key={hist.id}
                                className="historia-slide slide absolute w-full left-0 top-12 lg:top-[15%] invisible opacity-0"
                            >
                                <div className="relative w-full flex flex-col items-center text-center z-10 w-full mb-0 md:mb-10">
                                    <img
                                        src={hist.logo}
                                        alt={`Logo de ${hist.clientName}`}
                                        className="h-16 md:h-20 lg:h-24 w-auto object-contain mb-8 lg:mb-12 drop-shadow-sm transition-all"
                                    />

                                    {/* SUBTITULO (Estilo de Impacto Solicitado) */}
                                    <p className="hero-title-line uppercase font-extrabold font-nunito text-base md:text-xl tracking-[0.5em] bg-gradient-to-r from-[#0ACE9E] to-[#079ACD] bg-clip-text text-transparent w-full">
                                        {hist.tagline}
                                    </p>

                                    {/* TITULO */}
                                    <h2 className="hero-title-line text-3xl md:text-5xl lg:text-6xl font-extrabold font-nunito tracking-tight text-slate-800 dark:text-zinc-100 leading-tight mt-3 mb-6 w-full">
                                        {hist.title}
                                    </h2>

                                    {/* TEXTO DESCRIPTIVO CON PARRAFOS FORMATO MASIVO TOTAL JUSTIFICADO */}
                                    <div className="text-base md:text-lg lg:text-xl text-slate-600 dark:text-zinc-400 font-medium leading-relaxed w-full text-justify flex flex-col gap-6">
                                        {hist.desc.split('\n\n').map((paragraph, pIdx) => (
                                            <p key={pIdx}>
                                                {paragraph.trim().startsWith('**') &&
                                                paragraph.trim().endsWith('**') ? (
                                                    <strong className="block text-slate-800 dark:text-zinc-100 font-bold mb-2 text-lg lg:text-xl font-nunito tracking-tight">
                                                        {paragraph.replace(/\*\*/g, '').trim()}
                                                    </strong>
                                                ) : (
                                                    paragraph.split('\n').map((line, lIdx) => (
                                                        <React.Fragment key={lIdx}>
                                                            {line.trim()}
                                                            {lIdx <
                                                                paragraph.split('\n').length -
                                                                    1 && <br />}
                                                        </React.Fragment>
                                                    ))
                                                )}
                                            </p>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}
