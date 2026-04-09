'use client'

import React, { useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* ─── Data ─────────────────────────────────────────────────────────────── */
const SOLUCIONES: Record<
    string,
    {
        slug: string
        title: string
        tagline: string
        desc: string
        color: string
        logo: string
        featuresTitle: string
        features: { icon: string; title: string; desc: string; img?: string }[]
        bullets: string[]
        stats: { value: string; label: string }[]
    }
> = {
    telefonia: {
        slug: 'telefonia',
        title: 'Telefonía',
        tagline: 'Soluciones de telefonía a escala global',
        desc: 'Diferentes soluciones en telefonía que harán que tu negocio crezca a escala nacional y global. Presencia en México, Estados Unidos y el mundo con números virtuales, VoIP y SMS masivos.',
        color: '#0ACE3C',
        logo: '/logos/digytoblue.webp',
        featuresTitle: 'Conecta tu negocio al mundo desde el primer día',
        features: [
            {
                icon: '📞',
                title: 'Números Virtuales',
                desc: 'Presencia local en México, EE.UU. y más de 50 países sin infraestructura física. Redirige llamadas a donde necesites.',
            },
            {
                icon: '🌐',
                title: 'Telefonía VoIP',
                desc: 'Llamadas de alta calidad por internet. Reduce hasta un 70% tus costos de comunicación y escala sin límites.',
            },
            {
                icon: '💬',
                title: 'Envío de SMS Masivo',
                desc: 'Campañas de marketing y comunicación directa. Tasas de apertura superiores al 95% en segundos.',
            },
            {
                icon: '📊',
                title: 'Panel de Control',
                desc: 'Monitoreo en tiempo real de llamadas, minutos consumidos, grabaciones y reportes detallados de tu operación.',
            },
            {
                icon: '🔄',
                title: 'Integración con CRM',
                desc: 'Conecta tu telefonía directamente con tu CRM, WhatsApp y sistemas de atención al cliente existentes.',
            },
            {
                icon: '🛡️',
                title: 'Alta Disponibilidad',
                desc: 'Infraestructura redundante con SLA del 99.9%. Tu negocio siempre comunicado, sin interrupciones.',
            },
        ],
        bullets: [
            'Números locales en +50 países',
            'Portabilidad numérica incluida',
            'Grabación y transcripción de llamadas',
            'IVR inteligente personalizable',
            'API REST para integración total',
            'Soporte técnico 24/7 en español',
            'Facturación en pesos mexicanos',
            'Sin contratos de permanencia',
        ],
        stats: [
            { value: '50+', label: 'Países disponibles' },
            { value: '99.9%', label: 'Uptime garantizado' },
            { value: '-70%', label: 'Reducción en costos' },
            { value: '24/7', label: 'Soporte incluido' },
        ],
    },
    digybot: {
        slug: 'digybot',
        title: 'Digybot',
        tagline: 'Agentes de IA que venden, atienden y resuelven al instante',
        desc: 'DigyBot es una plataforma avanzada de Agentes de Inteligencia Artificial capaz de automatizar hasta el 80% de tus interacciones diarias, triplicar tu capacidad de ventas y operar 24/7 sin pausas.',
        color: '#079ACD',
        logo: '/logos/LogoDigybot.png',
        featuresTitle: 'Lo que Digybot hace mientras tú duermes',
        features: [
            {
                icon: '🤖',
                title: 'Agentes de Texto',
                desc: 'Responden al instante en WhatsApp, WebChat, Instagram y Email. Califican leads, agendan citas y hacen seguimiento con 98% de precisión.',
            },
            {
                icon: '🎙️',
                title: 'Agentes de Voz',
                desc: 'Realizan y reciben llamadas con lenguaje natural. Filtran clientes, derivan VIPs al equipo humano y cierran acuerdos sin intervención.',
            },
            {
                icon: '📱',
                title: 'Omnicanalidad Real',
                desc: 'Una sola consola para gestionar WhatsApp, Telefonía, Instagram, WebChat y Email. El contexto se mantiene entre canales.',
            },
            {
                icon: '🧠',
                title: 'IA con Conocimiento Propio',
                desc: 'Entrenamos tu agente con tus documentos, manuales y bases de datos. Respuestas consistentes y alineadas con tu marca.',
            },
            {
                icon: '⚡',
                title: 'No-Code + API',
                desc: 'Configura flujos de trabajo visualmente sin código. Escala con integraciones API REST a tu CRM o sistemas propios.',
            },
            {
                icon: '📈',
                title: 'Analytics en Tiempo Real',
                desc: 'Dashboard completo de conversaciones, tasas de resolución, leads generados y rendimiento de cada agente.',
            },
        ],
        bullets: [
            'Automatización del 80% de interacciones',
            'Integración nativa con WhatsApp Business API',
            'Agentes de voz con NLP avanzado',
            'Transferencia inteligente a agente humano',
            'Cobranza preventiva automatizada',
            'Módulo de ventas y calificación de leads',
            'Historial unificado de cliente 360°',
            'Implementación en menos de 72 horas',
        ],
        stats: [
            { value: '4x', label: 'Productividad operativa' },
            { value: '-60%', label: 'Tiempos de respuesta' },
            { value: '-32%', label: 'Costo por contacto' },
            { value: '80%', label: 'Interacciones automatizadas' },
        ],
    },
    'digyto-3c': {
        slug: 'digyto-3c',
        title: 'Digyto 3C',
        tagline:
            'Contact Center en la nube: atiende, vende y controla tu operación desde cualquier lugar del mundo',
        desc: 'Digyto 3C es tu contact center hospedado 100% en la nube. Tus agentes pueden estar en cualquier sucursal o país, hacer y recibir llamadas con marcador predictivo, y tú ves todo en tiempo real desde un dashboard centralizado.',
        color: '#0ACE9E',
        logo: '/logos/digytoblue.webp',
        featuresTitle: 'Tu equipo comercial siempre en el lugar correcto',
        features: [
            {
                icon: '☁️',
                title: 'Contact Center 100% en la Nube',
                desc: 'Sin servidores físicos ni instalaciones. Activa tu contact center en horas y habilita agentes en cualquier sucursal o desde casa con solo una conexión a internet.',
                img: '/img/soluciones/3c/1.jpg',
            },
            {
                icon: '📞',
                title: 'Marcador Predictivo Inbound y Outbound',
                desc: 'Maximiza el tiempo de conversación de tus agentes con marcador predictivo para campañas outbound y cola inteligente para llamadas entrantes con IVR y popup del cliente al contestar.',
                img: '/img/soluciones/3c/2.jpg',
            },
            {
                icon: '🔀',
                title: 'Hasta 5 Líneas por Agente',
                desc: 'Cada agente puede gestionar de 1 a 5 líneas simultáneas para maximizar contactos, con transferencias de llamada y conferencias disponibles en todo momento.',
                img: '/img/soluciones/3c/3.jpg',
            },
            {
                icon: '🔗',
                title: 'Integración Nativa con CRM Digyto',
                desc: 'Al recibir o marcar una llamada, el perfil completo del cliente aparece en pantalla automáticamente. Historial, notas y seguimiento sin cambiar de herramienta.',
                img: '/img/soluciones/3c/4.jpg',
            },
            {
                icon: '📊',
                title: 'Dashboard de Control en Tiempo Real',
                desc: 'Supervisores y directivos monitorean colas activas, tiempos de espera, agentes conectados y métricas de campaña al instante desde cualquier dispositivo.',
                img: '/img/soluciones/3c/5.jpg',
            },
            {
                icon: '💸',
                title: 'Pago Mes a Mes Sin Contratos',
                desc: 'Escala o reduce asientos según tu operación. Sin contratos forzosos, sin pagar por lo que no usas. 1 DID gratis incluido por cada 5 asientos.',
                img: '/img/soluciones/3c/6.jpg',
            },
        ],
        bullets: [
            'Contact center hospedado en la nube, todo en uno',
            'Marcador predictivo Inbound y Outbound',
            'Agentes en cualquier sucursal o parte del mundo',
            '1 a 5 líneas por agente para agilizar llamadas',
            'IVR con popup de información del cliente',
            'Integración nativa con CRM Digyto',
            'Transferencias de llamada y conferencias',
            'Scripts y campos personalizables por campaña',
            'Programación de llamadas y citas',
            'Dashboards en tiempo real para supervisores',
            '1 DID gratis por cada 5 asientos',
            'Pago mes a mes, sin contratos forzosos',
        ],
        stats: [
            { value: '100%', label: 'En la nube, sin instalaciones' },
            { value: '5x', label: 'Líneas por agente' },
            { value: '+60%', label: 'Tiempo útil de conversación' },
            { value: 'Horas', label: 'Para activar tu operación' },
        ],
    },
    crm: {
        slug: 'crm',
        title: 'CRM Digyto',
        tagline:
            'Tus clientes en el centro, tu negocio bajo control — desde cualquier lugar y en tiempo real',
        desc: 'CRM Digyto centraliza toda la operación comercial: gestión de leads, seguimiento de ventas, atención al cliente, marketing y reportes — todo integrado con Digyto 3C, Digybot y SMS Masivos.',
        color: '#10B981',
        logo: '/logos/digytoblue.webp',
        featuresTitle: 'Cada cliente importa. Ninguno se queda sin respuesta.',
        features: [
            {
                icon: '🎯',
                title: 'Automatización de Fuerza de Ventas',
                desc: 'Administra y da seguimiento a leads, califica prospectos, convierte oportunidades y genera cotizaciones y facturas desde un solo lugar.',
                img: '/img/soluciones/crm/1.jpg',
            },
            {
                icon: '📣',
                title: 'Automatización de Marketing',
                desc: 'Crea campañas de correo masivo, administra formularios web para captura de leads y lleva el control de cada campaña con métricas en tiempo real.',
                img: '/img/soluciones/crm/2.jpg',
            },
            {
                icon: '🎧',
                title: 'Atención al Cliente y Soporte',
                desc: 'Administra y rastrea tickets de soporte, ofrece un portal de clientes, convierte correos en casos automáticamente y mantén una base de conocimiento actualizada.',
                img: '/img/soluciones/crm/3.jpg',
            },
            {
                icon: '📦',
                title: 'Administración de Productos y Servicios',
                desc: 'Gestiona listas de precios, proveedores, órdenes de venta y órdenes de compra integradas directamente al flujo comercial.',
                img: '/img/soluciones/crm/4.jpg',
            },
            {
                icon: '🔗',
                title: 'Integraciones Nativas',
                desc: 'Conecta con Digyto 3C, Digybot, SMS Masivos, Google Calendar, correo masivo y más. Todo dentro del mismo ecosistema, sin saltar entre herramientas.',
                img: '/img/soluciones/crm/5.jpg',
            },
            {
                icon: '📊',
                title: 'Reportes y Dashboards',
                desc: 'Visualiza el desempeño de tu negocio con dashboards en tiempo real, reportes en columnas y gráficos. Toma decisiones con datos, no con suposiciones.',
                img: '/img/soluciones/crm/6.jpg',
            },
        ],
        bullets: [
            'Administración y seguimiento de leads',
            'Calificación y conversión de prospectos',
            'Cotizaciones, facturas y órdenes de venta',
            'Campañas de correo masivo y formularios web',
            'Tickets de soporte y portal de clientes',
            'Listas de precios, proveedores y órdenes de compra',
            'Integración con Digyto 3C, Digybot y SMS Masivos',
            'Dashboards y reportes en tiempo real',
        ],
        stats: [
            { value: '+28%', label: 'Tasa de cierre' },
            { value: '360°', label: 'Vista del cliente' },
            { value: '0', label: 'Leads sin seguimiento' },
            { value: '1', label: 'Solo plataforma para todo' },
        ],
    },
    'mineria-de-datos': {
        slug: 'mineria-de-datos',
        title: 'Minería de Datos',
        tagline: 'Información valiosa convertida en decisiones inteligentes',
        desc: 'Transformamos grandes volúmenes de datos en inteligencia accionable. Centraliza la información de tu negocio y accede a ella desde cualquier lugar, con modelos predictivos que anticipan el futuro.',
        color: '#3B82F6',
        logo: '/logos/digytoblue.webp',
        featuresTitle: 'De datos sin forma a decisiones que mueven el negocio',
        features: [
            {
                icon: '🔍',
                title: 'Extracción y Limpieza',
                desc: 'Capturamos datos de múltiples fuentes (ERP, CRM, redes sociales, sensores) y los unificamos en un solo repositorio limpio.',
            },
            {
                icon: '🧮',
                title: 'Modelos Predictivos',
                desc: 'Machine Learning aplicado a churn, demanda, fraude y oportunidades. Anticipa lo que pasará antes de que pase.',
            },
            {
                icon: '📊',
                title: 'Dashboards BI',
                desc: 'Visualizaciones interactivas en tiempo real para directivos y áreas operativas. Decisiones basadas en datos, no en intuición.',
            },
            {
                icon: '🗄️',
                title: 'Data Lake & Warehouse',
                desc: 'Arquitectura de datos escalable en la nube (AWS, Azure, GCP). Almacena todo, accede a lo que necesitas, cuando lo necesitas.',
            },
            {
                icon: '🔐',
                title: 'Gobierno de Datos',
                desc: 'Políticas de calidad, linaje, seguridad y cumplimiento normativo (GDPR, LFPDPPP). Tus datos, protegidos y bajo control.',
            },
            {
                icon: '⚡',
                title: 'Procesamiento en Tiempo Real',
                desc: 'Pipelines de streaming para análisis de eventos al instante. Reacciona a lo que está pasando ahora mismo en tu negocio.',
            },
        ],
        bullets: [
            'ETL y ELT a escala con Apache Spark',
            'Integración con más de 100 fuentes de datos',
            'Modelos de IA/ML personalizados por industria',
            'Reportes ejecutivos automatizados',
            'Alertas inteligentes por anomalías',
            'Data storytelling para presentaciones',
            'Cumplimiento GDPR y LFPDPPP',
            'Equipo de Data Scientists dedicado',
        ],
        stats: [
            { value: '100+', label: 'Fuentes de datos' },
            { value: '-45%', label: 'Tiempo de decisión' },
            { value: '+22%', label: 'Eficiencia operativa' },
            { value: 'Real', label: 'Time processing' },
        ],
    },

    /* ─── Verticales de industria ─────────────────────────────────────── */
    finanzas: {
        slug: 'finanzas',
        title: 'Banca & Crédito',
        tagline: 'Agentes de IA que cobran, recaudan y colocan créditos por ti',
        desc: 'Digybot automatiza todo el ciclo de cobranza y originación de crédito: desde la recopilación de documentos hasta campañas masivas de voz y mensajes de recordatorio, sin intervención humana.',
        color: '#6366F1',
        logo: '/img/home/soluciones/finanzas.svg',
        featuresTitle: 'Recupera cartera sin contratar más personal',
        features: [
            {
                icon: '🎙️',
                title: 'Campañas de Cobranza por Voz',
                desc: 'Agentes de voz IA llaman automáticamente a deudores, negocian fechas de pago y registran compromisos sin que un ejecutivo marque un solo número.',
                img: '/img/soluciones/finanzas/1.jpg',
            },
            {
                icon: '💬',
                title: 'Recordatorios por WhatsApp y SMS',
                desc: 'Secuencias automáticas de mensajes personalizados por canal: recordatorio previo al vencimiento, día de vencimiento y seguimiento post-mora con tono y frecuencia configurables.',
                img: '/img/soluciones/finanzas/2.png',
            },
            {
                icon: '📂',
                title: 'Recopilación de Documentos para Crédito',
                desc: 'El agente solicita, recibe y valida INE, comprobante de domicilio, estados de cuenta y CURP directamente por WhatsApp, sin formularios ni portales complicados.',
                img: '/img/soluciones/finanzas/3.jpg',
            },
            {
                icon: '📊',
                title: 'Dashboard de Cartera en Tiempo Real',
                desc: 'Visualiza el estado de tu cartera: montos vencidos, promesas de pago, efectividad de campañas y rendimiento por agente o segmento.',
                img: '/img/soluciones/finanzas/4.jpg',
            },
            {
                icon: '🔀',
                title: 'Escalado Inteligente a Ejecutivo',
                desc: 'Cuando el cliente quiere negociar o escalar, el agente transfiere la conversación con historial completo al ejecutivo correcto, sin pérdida de contexto.',
                img: '/img/soluciones/finanzas/5.jpg',
            },
            {
                icon: '⚙️',
                title: 'Segmentación y Estrategia de Campaña',
                desc: 'Define reglas de negocio por bucket de mora, monto, perfil de riesgo o producto. Cada segmento recibe la estrategia de contacto y el mensaje adecuado.',
                img: '/img/soluciones/finanzas/6.jpg',
            },
        ],
        bullets: [
            'Llamadas automáticas de cobranza con voz natural',
            'Recordatorios multicanal: WhatsApp, SMS, email y voz',
            'Recopilación de expediente de crédito por WhatsApp',
            'Negociación y registro de promesas de pago automatizada',
            'Segmentación por bucket de mora y perfil de riesgo',
            'Integración con core bancario y sistemas de cobranza',
            'Escalado a ejecutivo con contexto completo de conversación',
            'Reportes de efectividad de cartera en tiempo real',
        ],
        stats: [
            { value: '+65%', label: 'Recuperación de cartera' },
            { value: '-70%', label: 'Costo por gestión' },
            { value: '24/7', label: 'Operación automatizada' },
            { value: '3x', label: 'Más contactos por día' },
        ],
    },
    'salud-y-bienestar': {
        slug: 'salud-y-bienestar',
        title: 'Salud & Bienestar',
        tagline: 'Digybot gestiona tus citas, agendas y pacientes en todas tus sucursales',
        desc: 'Un agente de IA que agenda, confirma, reagenda y manda recordatorios de citas médicas por WhatsApp o voz, consulta disponibilidad en tiempo real y centraliza la operación de todas tus sucursales sin intervención humana.',
        color: '#10B981',
        logo: '/img/home/soluciones/salud.svg',
        featuresTitle: 'Agenda llena, pacientes felices y cero llamadas sin respuesta',
        features: [
            {
                icon: '📅',
                title: 'Agendamiento 24/7 por WhatsApp',
                desc: 'El paciente escribe o llama a cualquier hora y el agente revisa disponibilidad, asigna médico, sucursal y horario, y confirma la cita al instante sin recepcionista.',
                img: '/img/soluciones/salud/1.jpg',
            },
            {
                icon: '🔔',
                title: 'Recordatorios Automáticos',
                desc: 'El agente envía recordatorios el día anterior y horas antes de la cita. Si el paciente cancela o pide reagendar, lo gestiona solo y libera el espacio para otro paciente.',
                img: '/img/soluciones/salud/2.jpg',
            },
            {
                icon: '🏢',
                title: 'Multi-Sucursal Centralizado',
                desc: 'Conecta todas tus clínicas o consultorios en un solo panel. El agente sabe qué médico está disponible en qué sede y dirige al paciente a la opción más conveniente.',
                img: '/img/soluciones/salud/3.jpg',
            },
            {
                icon: '📣',
                title: 'Campañas de Promociones',
                desc: 'Lanza campañas masivas de WhatsApp o voz para promocionar chequeos, vacunas, descuentos de temporada o nuevos servicios a tu base de pacientes segmentada.',
                img: '/img/soluciones/salud/4.png',
            },
            {
                icon: '📊',
                title: 'Consulta de Disponibilidad en Tiempo Real',
                desc: 'Los médicos y coordinadores consultan la agenda en tiempo real desde cualquier dispositivo. Sin llamadas internas, sin hojas de cálculo, sin errores de doble cita.',
                img: '/img/soluciones/salud/5.jpg',
            },
            {
                icon: '⭐',
                title: 'Encuestas Post-Consulta',
                desc: 'Al terminar la cita, el agente manda automáticamente una encuesta de satisfacción y recopila reseñas para Google o redes sociales sin que el staff haga nada.',
                img: '/img/soluciones/salud/6.jpg',
            },
        ],
        bullets: [
            'Agendamiento por WhatsApp, voz y web sin recepcionista',
            'Gestión multi-sucursal y multi-médico desde un panel',
            'Recordatorios automáticos y reducción de no-shows',
            'Reagendamiento y cancelación gestionados por el agente',
            'Campañas masivas de promociones a base de pacientes',
            'Consulta de disponibilidad en tiempo real para staff',
            'Encuestas de satisfacción y reseñas automáticas',
            'Integración con agendas existentes (Google Calendar, etc.)',
        ],
        stats: [
            { value: '-60%', label: 'No-shows' },
            { value: '24/7', label: 'Agendamiento activo' },
            { value: '+40%', label: 'Ocupación de agenda' },
            { value: '0', label: 'Llamadas internas' },
        ],
    },
    restaurantes: {
        slug: 'restaurantes',
        title: 'Restaurantes',
        tagline:
            'Tu cliente pide por WhatsApp, paga y el pedido llega — sin que nadie conteste el teléfono',
        desc: 'Digybot atiende a tus clientes por WhatsApp las 24 horas: muestra el menú, levanta el pedido, confirma el pago y notifica a cocina. Para domicilio o reserva de mesa, todo el flujo es automático y sin intervención de tu personal.',
        color: '#EF4444',
        logo: '/img/home/soluciones/restaurantes.svg',
        featuresTitle: 'Más pedidos, menos espera, clientes que regresan',
        features: [
            {
                icon: '📋',
                title: 'Menú Interactivo por WhatsApp',
                desc: 'El cliente escribe y Digybot le muestra el menú completo con fotos, precios y opciones. Puede personalizar su orden (sin cebolla, extra queso) y el agente lo registra todo.',
                img: '/img/soluciones/restaurantes/1.png',
            },
            {
                icon: '🛵',
                title: 'Pedido a Domicilio de Punta a Punta',
                desc: 'El cliente elige sus platillos, da su dirección, paga en línea y recibe confirmación automática. El restaurante recibe el pedido listo para preparar y enviarlo.',
                img: '/img/soluciones/restaurantes/2.jpg',
            },
            {
                icon: '📅',
                title: 'Reserva de Mesas sin Llamadas',
                desc: 'El agente consulta disponibilidad en tiempo real, asigna la mesa, confirma la reserva y manda recordatorio el día anterior. Sin que nadie del staff tenga que contestar.',
                img: '/img/soluciones/restaurantes/3.jpg',
            },
            {
                icon: '💳',
                title: 'Cobro y Confirmación de Pago',
                desc: 'Integración con pasarelas de pago para que el cliente pague directo en el chat. El pedido solo se procesa cuando el pago es confirmado, eliminando pedidos falsos.',
                img: '/img/soluciones/restaurantes/4.png',
            },
            {
                icon: '📣',
                title: 'Campañas de Promociones',
                desc: 'Manda promociones, combos del día o descuentos de temporada a tu base de clientes por WhatsApp. Segmenta por frecuencia de visita o platillo favorito.',
                img: '/img/soluciones/restaurantes/5.jpg',
            },
            {
                icon: '🏢',
                title: 'Multi-Sucursal desde un Panel',
                desc: 'Si tienes varias ubicaciones, el agente dirige al cliente a la sucursal más cercana o disponible y centraliza todos los pedidos en un solo dashboard.',
                img: '/img/soluciones/restaurantes/6.jpg',
            },
        ],
        bullets: [
            'Menú digital con fotos, precios y personalización',
            'Flujo completo: pedido → pago → cocina → entrega',
            'Reservas de mesa sin llamadas ni staff',
            'Cobro en línea integrado al chat',
            'Campañas de WhatsApp a base de clientes',
            'Gestión multi-sucursal desde un solo panel',
            'Notificaciones automáticas al cliente en cada paso',
            'Encuestas de satisfacción post-pedido',
        ],
        stats: [
            { value: '24/7', label: 'Toma pedidos sin parar' },
            { value: '+40%', label: 'Pedidos por WhatsApp' },
            { value: '0', label: 'Llamadas para reservar' },
            { value: '+35%', label: 'Clientes recurrentes' },
        ],
    },
    retail: {
        slug: 'retail',
        title: 'Retail & E-commerce',
        tagline:
            'Tu tienda en línea completa dentro de WhatsApp: catálogo, pago y seguimiento sin salir del chat',
        desc: 'Digybot convierte tu WhatsApp en un e-commerce completo. El cliente ve tus productos, elige, paga con un enlace y el pedido se actualiza solo en cada etapa: confirmado, preparando, enviado y entregado.',
        color: '#F59E0B',
        logo: '/img/home/soluciones/retail.svg',
        featuresTitle: 'De visita a compra, y de compra a cliente de por vida',
        features: [
            {
                icon: '🛍️',
                title: 'Catálogo de Productos por WhatsApp',
                desc: 'El agente muestra tus productos con fotos, descripción, precio y stock disponible directo en el chat. El cliente navega y elige sin salir de WhatsApp.',
                img: '/img/soluciones/retail/1.jpg',
            },
            {
                icon: '💳',
                title: 'Pago con Enlace en el Chat',
                desc: 'Al confirmar el pedido, el agente genera y manda un enlace de pago al instante. El cliente paga con tarjeta, transferencia o efectivo y el pedido se activa automáticamente.',
                img: '/img/soluciones/retail/2.jpg',
            },
            {
                icon: '📦',
                title: 'Pedido que se Actualiza Solo',
                desc: 'Desde que el cliente paga hasta que recibe su producto, el agente le notifica cada cambio de estado: confirmado, en preparación, enviado y entregado. Sin que nadie lo haga manualmente.',
                img: '/img/soluciones/retail/3.jpg',
            },
            {
                icon: '🔄',
                title: 'Recuperación de Carritos Abandonados',
                desc: 'Si el cliente no completó su pago, el agente le manda un recordatorio automático con el enlace de pago activo y un incentivo para cerrar la compra.',
                img: '/img/soluciones/retail/4.jpg',
            },
            {
                icon: '📣',
                title: 'Campañas de Recompra',
                desc: 'Manda promociones, lanzamientos y ofertas personalizadas a tu base de clientes segmentada por historial de compra, frecuencia o producto favorito.',
                img: '/img/soluciones/retail/5.jpg',
            },
            {
                icon: '📊',
                title: 'Panel de Control de Ventas',
                desc: 'Visualiza tus pedidos, pagos pendientes, productos más vendidos y clientes más activos en un dashboard centralizado en tiempo real.',
                img: '/img/soluciones/retail/6.jpg',
            },
        ],
        bullets: [
            'Catálogo interactivo con fotos, precios y stock en WhatsApp',
            'Enlace de pago generado automáticamente en el chat',
            'Estado del pedido actualizado automáticamente',
            'Notificaciones en cada etapa: pago, preparación, envío, entrega',
            'Recuperación automática de carritos abandonados',
            'Campañas de recompra y promociones a base de clientes',
            'Panel centralizado de pedidos y ventas en tiempo real',
            'Integración con Shopify, WooCommerce y plataformas propias',
        ],
        stats: [
            { value: '24/7', label: 'Tienda siempre abierta' },
            { value: '+50%', label: 'Conversión de pedidos' },
            { value: '-40%', label: 'Abandono de carrito' },
            { value: '0', label: 'Actualizaciones manuales' },
        ],
    },
    bpo: {
        slug: 'bpo',
        title: 'BPO & Contact Centers',
        tagline:
            'Agentes de IA que atienden, escalan y cierran — para tu contact center o el nuestro',
        desc: 'Tanto si ya tienes tu propio contact center como si quieres tercerizar la operación, Digybot pone agentes de voz e IA a trabajar: atienden llamadas entrantes, ejecutan campañas outbound masivas, escalan al humano correcto con todo el contexto y graban cada interacción.',
        color: '#8B5CF6',
        logo: '/img/home/soluciones/bpo.svg',
        featuresTitle: 'Atención masiva, sin errores, sin baches, sin límite',
        features: [
            {
                icon: '🎙️',
                title: 'Agente de Voz IA para Inbound',
                desc: 'El agente contesta llamadas entrantes al instante, identifica al cliente, resuelve dudas frecuentes y escala a un humano solo cuando es necesario — con todo el contexto ya cargado.',
                img: '/img/soluciones/bpo/1.jpg',
            },
            {
                icon: '📞',
                title: 'Campañas Outbound Masivas',
                desc: 'Lanza miles de llamadas o mensajes de WhatsApp automáticos para cobranza, encuestas, confirmaciones o promociones. El agente habla, registra la respuesta y actualiza el CRM solo.',
                img: '/img/soluciones/bpo/2.jpg',
            },
            {
                icon: '🔀',
                title: 'Escalado Inteligente al Agente Humano',
                desc: 'Cuando la conversación lo requiere, el agente transfiere al ejecutivo adecuado según habilidad, idioma o disponibilidad, sin que el cliente tenga que repetir nada.',
                img: '/img/soluciones/bpo/3.jpg',
            },
            {
                icon: '📝',
                title: 'Grabación, Transcripción y QA con IA',
                desc: 'Cada llamada o chat queda grabado y transcrito automáticamente. La IA evalúa la calidad, detecta problemas y genera reportes de coaching para supervisores.',
                img: '/img/soluciones/bpo/4.jpg',
            },
            {
                icon: '📊',
                title: 'Dashboard de Operación en Tiempo Real',
                desc: 'Supervisores y directivos ven colas activas, tiempos de espera, TMO y FCR en vivo. Alertas automáticas cuando los indicadores se salen del rango.',
                img: '/img/soluciones/bpo/5.jpg',
            },
            {
                icon: '🌐',
                title: 'Omnicanal: Voz, WhatsApp, Chat y Email',
                desc: 'Todos los canales en un solo panel. El agente de IA atiende simultáneamente por voz, WhatsApp y chat web sin perder el hilo de ninguna conversación.',
                img: '/img/soluciones/bpo/6.jpg',
            },
        ],
        bullets: [
            'Agente de voz IA para inbound y outbound',
            'Campañas masivas de llamadas y WhatsApp automatizadas',
            'Escalado a humano con contexto completo',
            'Grabación y transcripción automática de 100% de llamadas',
            'QA con IA: scoring y coaching por agente',
            'Dashboard en tiempo real para supervisores',
            'Omnicanal: voz, WhatsApp, chat, email en un panel',
            'Funciona para contact center propio o tercerizado',
        ],
        stats: [
            { value: '-35%', label: 'Costo por contacto' },
            { value: '+60%', label: 'First call resolution' },
            { value: '100%', label: 'Llamadas grabadas y transcritas' },
            { value: '24/7', label: 'Operación sin pausas' },
        ],
    },
    'fiscal-y-contable': {
        slug: 'fiscal-y-contable',
        title: 'Fiscal & Contable',
        tagline:
            'Tu contador virtual que nunca olvida una fecha, una factura ni una obligación ante el SAT',
        desc: 'Digybot actúa como una contadora digital: descarga tus facturas, cruza ingresos y egresos, te avisa antes de cada vencimiento y te mantiene siempre en regla ante el SAT — sin que tengas que perseguir a nadie ni arriesgarte a multas.',
        color: '#0ACE9E',
        logo: '/img/home/soluciones/contable.svg',
        featuresTitle: 'Sin multas, sin sorpresas, con el SAT siempre en orden',
        features: [
            {
                icon: '🧾',
                title: 'Descarga Automática de CFDIs',
                desc: 'El agente descarga todos tus CFDIs emitidos y recibidos directo del SAT, los clasifica por tipo, RFC y período sin que muevas un dedo.',
                img: '/img/soluciones/fiscal/1.jpg',
            },
            {
                icon: '📅',
                title: 'Alertas de Fechas Límite',
                desc: 'Declaraciones mensuales, pagos provisionales, ISR, IVA, DIOT — el agente te avisa con anticipación para que nunca pagues una multa por olvido.',
                img: '/img/soluciones/fiscal/2.jpg',
            },
            {
                icon: '🔍',
                title: 'Validación de Facturas y Proveedores',
                desc: 'Verifica en tiempo real que cada factura que recibes sea válida ante el SAT y que tus proveedores no estén en lista negra o con irregularidades fiscales.',
                img: '/img/soluciones/fiscal/3.jpg',
            },
            {
                icon: '📊',
                title: 'Conciliación de Ingresos y Egresos',
                desc: 'Cruza automáticamente tus facturas con tus movimientos bancarios. Detecta diferencias, gastos sin factura y deducciones que te podrías estar perdiendo.',
                img: '/img/soluciones/fiscal/4.jpg',
            },
            {
                icon: '📈',
                title: 'Reporte Listo para tu Contador',
                desc: 'Genera resúmenes mensuales con todo organizado: facturas, balance, impuestos calculados y observaciones — para que tu contador firme sin tener que rebuscar nada.',
                img: '/img/soluciones/fiscal/5.jpg',
            },
            {
                icon: '✅',
                title: 'Opinión de Cumplimiento Siempre Positiva',
                desc: 'El agente monitorea tu estatus ante el SAT continuamente y te alerta si algo cambia para que resuelvas antes de que afecte tu operación o tus créditos.',
                img: '/img/soluciones/fiscal/6.jpg',
            },
        ],
        bullets: [
            'Descarga automática de CFDIs emitidos y recibidos del SAT',
            'Alertas anticipadas de vencimientos fiscales',
            'Validación de facturas y proveedores en tiempo real',
            'Conciliación bancaria contra CFDIs automática',
            'Reporte mensual listo para contador',
            'Monitoreo continuo de opinión de cumplimiento SAT',
            'Detección de deducciones no aplicadas',
            'Compatible con CONTPAQi, Aspel y SAP',
        ],
        stats: [
            { value: '0', label: 'Multas por vencimiento' },
            { value: '-80%', label: 'Trabajo manual contable' },
            { value: '100%', label: 'CFDIs descargados y validados' },
            { value: 'Siempre', label: 'Opinión de cumplimiento positiva' },
        ],
    },
}

/* ─── Page ─────────────────────────────────────────────────────────────── */
/* 
    NOTA: Las funciones generateStaticParams y generateMetadata 
    han sido comentadas para que este archivo pueda ser un 'use client' 
    y soportar animaciones GSAP de forma directa en el mismo archivo.
*/
// export async function generateStaticParams() {
//     return Object.keys(SOLUCIONES).map((slug) => ({ slug }))
// }

// export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
//     const { slug } = await params
//     const sol = SOLUCIONES[slug]
//     if (!sol) return {}
//     return {
//         title: `${sol.title} — Digyto`,
//         description: sol.desc,
//     }
// }

export default function SolucionPage({ params }: { params: Promise<{ slug: string }> }) {
    // Usamos React.use() para desenrollar la promesa de params en un Client Component
    const { slug } = React.use(params) as { slug: string }
    const sol = SOLUCIONES[slug]
    if (!sol) notFound()

    const heroRef = useRef<HTMLDivElement>(null)
    const glowRef = useRef<HTMLDivElement>(null)
    const contentRef = useRef<HTMLDivElement>(null)
    const cardsRef = useRef<(HTMLDivElement | null)[]>([])
    const statsRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            // 1. Animación de entrada fluida para el Hero (Split/Stagger)
            gsap.fromTo(
                contentRef.current?.children ?? [],
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    stagger: 0.15,
                    ease: 'power2.out',
                    delay: 0.1
                }
            )

            // 2. Movimiento orgánico del fondo (Glow) siguiendo el ratón
            const onMouseMove = (e: MouseEvent) => {
                if (!heroRef.current || !glowRef.current) return
                const { left, top, width, height } = heroRef.current.getBoundingClientRect()
                const x = (e.clientX - left) / width - 0.5
                const y = (e.clientY - top) / height - 0.5
                gsap.to(glowRef.current, {
                    x: x * 150,
                    y: y * 150,
                    duration: 2,
                    ease: 'power2.out',
                })
            }
            window.addEventListener('mousemove', onMouseMove)

            // 3. Aparición de Stats al hacer scroll
            gsap.fromTo(
                statsRef.current?.children ?? [],
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: statsRef.current,
                        start: 'top 85%',
                    },
                }
            )

            // 4. Efecto Focus ("Spotlight") en Tarjetas de Capacidades
            // Aparecen al hacer scroll
            const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[]
            
            cards.forEach((card, i) => {
                gsap.fromTo(
                    card,
                    { opacity: 0, y: 50 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: card,
                            start: 'top 90%',
                        },
                        delay: (i % 3) * 0.1
                    }
                )

                // Efecto Spotlight en Hover
                const onCardEnter = () => {
                    // Resaltar la tarjeta actual
                    gsap.to(card, {
                        scale: 1.05,
                        zIndex: 10,
                        duration: 0.4,
                        ease: 'power2.out',
                        boxShadow: `0 20px 40px -10px ${sol.color}40`,
                        borderColor: sol.color
                    })
                    
                    // Atenuar (dim) las demás
                    const siblings = cards.filter(c => c !== card)
                    gsap.to(siblings, {
                        opacity: 0.4,
                        scale: 0.95,
                        filter: 'blur(2px)',
                        duration: 0.4,
                        ease: 'power2.out'
                    })
                }

                const onCardLeave = () => {
                    // Restaurar todas las tarjetas
                    gsap.to(cards, {
                        scale: 1,
                        opacity: 1,
                        zIndex: 1,
                        filter: 'blur(0px)',
                        duration: 0.4,
                        ease: 'power2.out',
                        boxShadow: 'none',
                        clearProps: 'borderColor'
                    })
                }

                card.addEventListener('mouseenter', onCardEnter)
                card.addEventListener('mouseleave', onCardLeave)
                
                return () => {
                    card.removeEventListener('mouseenter', onCardEnter)
                    card.removeEventListener('mouseleave', onCardLeave)
                }
            })

            return () => {
                window.removeEventListener('mousemove', onMouseMove)
            }
        }, heroRef)

        return () => ctx.revert()
    }, [slug])

    return (
        <main className="relative bg-transparent min-h-screen" ref={heroRef}>
            {/* Hero */}
            <section className="relative pt-20 pb-16 px-6 lg:px-16 flex flex-col items-center justify-center text-center">
                <div
                    ref={glowRef}
                    className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[50vw] max-w-[900px] rounded-full opacity-[0.08] blur-[130px] will-change-transform"
                    style={{ background: sol.color }}
                />

                <div ref={contentRef} className="relative z-10 flex flex-col items-center">
                    <p
                        className="uppercase font-extrabold font-nunito text-sm tracking-[0.45em] mb-4"
                        style={{ color: sol.color }}
                    >
                        {sol.title}
                    </p>

                    <h1 className="font-nunito font-black text-4xl md:text-5xl lg:text-6xl leading-[1.1] text-[#0D1B3E] dark:text-zinc-100 tracking-tight mb-6 max-w-4xl">
                        {sol.tagline}
                    </h1>

                    <div className="h-1 w-20 rounded-full mb-6" style={{ background: sol.color }} />

                    <p className="text-lg text-slate-600 dark:text-zinc-400 max-w-2xl leading-relaxed mb-10">
                        {sol.desc}
                    </p>

                    <div className="flex flex-wrap gap-4 justify-center">
                        <Link
                            href="https://wa.me/5215500000000"
                            target="_blank"
                            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm border transition-all duration-200 hover:scale-[1.03] text-[#0D1B3E] dark:text-zinc-100 border-zinc-300 dark:border-zinc-700"
                        >
                            Hablar con un experto
                            <svg
                                className="w-4 h-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2.5}
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z"
                                />
                            </svg>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="relative px-6 lg:px-16 pb-16">
                <div
                    ref={statsRef}
                    className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {sol.stats.map((stat) => (
                        <div key={stat.label} className="flex flex-col items-center text-center">
                            <span
                                className="font-nunito font-black text-4xl sm:text-5xl mb-1"
                                style={{ color: sol.color }}
                            >
                                {stat.value}
                            </span>
                            <span className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-zinc-400">
                                {stat.label}
                            </span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Features grid */}
            <section className="relative px-6 lg:px-16 pb-20">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <p className="uppercase font-extrabold font-nunito text-sm tracking-[0.4em] mb-3 text-slate-500 dark:text-zinc-500">
                            Capacidades
                        </p>
                        <h2 className="font-nunito font-black text-3xl md:text-4xl text-[#0D1B3E] dark:text-zinc-100">
                            {sol.featuresTitle}
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {sol.features.map((f, i) => (
                            <div
                                key={f.title}
                                ref={(el) => {
                                    if (el) cardsRef.current[i] = el
                                }}
                                className="relative group flex flex-col rounded-3xl p-7 bg-[#F5F4F0] border border-zinc-200 dark:border-0 shadow-lg dark:shadow-none overflow-hidden transition-transform duration-300 hover:-translate-y-1"
                            >
                                {/* Dark overlay */}
                                <div
                                    className="absolute inset-0 rounded-3xl hidden dark:block pointer-events-none"
                                    style={{
                                        backgroundImage: 'url(/img/backgrounds/bg_atombio.png)',
                                        backgroundSize: 'cover',
                                        backgroundPosition: 'center',
                                        boxShadow: `0 2px 0px 0 ${sol.color}55 inset, 0 8px 40px -8px ${sol.color}33`,
                                    }}
                                />
                                <div className="relative z-10 flex flex-col h-full">
                                    {f.img ? (
                                        <div className="relative w-full h-56 rounded-2xl overflow-hidden mb-4">
                                            <Image
                                                src={f.img}
                                                alt={f.title}
                                                fill
                                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                                className="object-cover"
                                            />
                                        </div>
                                    ) : (
                                        <div
                                            className="w-11 h-11 rounded-xl flex items-center justify-center text-xl mb-4"
                                            style={{ background: sol.color + '20' }}
                                        >
                                            {f.icon}
                                        </div>
                                    )}
                                    <h3 className="font-nunito font-black text-lg mb-2 text-[#0D1B3E] dark:text-zinc-100">
                                        {f.title}
                                    </h3>
                                    <div
                                        className="h-px w-full mb-3 opacity-25"
                                        style={{ background: sol.color }}
                                    />
                                    <p className="text-[#1a2b4a] dark:text-white text-sm leading-relaxed">
                                        {f.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Bullets + CTA side by side */}
            <section className="relative px-6 lg:px-16 pb-24">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                    {/* Bullets */}
                    <div>
                        <p
                            className="uppercase font-extrabold font-nunito text-sm tracking-[0.4em] mb-3"
                            style={{ color: sol.color }}
                        >
                            Lo que viene incluido
                        </p>
                        <h2 className="font-nunito font-black text-3xl md:text-4xl text-[#0D1B3E] dark:text-zinc-100 mb-8 leading-tight">
                            Todo listo para operar desde el día uno
                        </h2>
                        <ul className="flex flex-col gap-3">
                            {sol.bullets.map((b) => (
                                <li key={b} className="flex items-start gap-3">
                                    <svg
                                        className="mt-0.5 w-5 h-5 shrink-0"
                                        viewBox="0 0 20 20"
                                        fill="none"
                                    >
                                        <circle cx="10" cy="10" r="9" fill={sol.color + '20'} />
                                        <path
                                            d="M6 10.5l2.5 2.5 5.5-5.5"
                                            stroke={sol.color}
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                    <span className="text-[#1a2b4a] dark:text-zinc-300 text-sm leading-snug">
                                        {b}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Mini CTA card */}
                    <div
                        className="relative rounded-3xl overflow-hidden p-10 flex flex-col items-start"
                        style={{
                            background: `linear-gradient(135deg, ${sol.color}22 0%, ${sol.color}08 100%)`,
                            border: `1.5px solid ${sol.color}40`,
                        }}
                    >
                        <div
                            className="pointer-events-none absolute inset-0 opacity-5"
                            style={{
                                backgroundImage: 'url(/img/backgrounds/bg_atombio.png)',
                                backgroundSize: 'cover',
                            }}
                        />
                        <div className="relative z-10">
                            <div
                                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-6"
                                style={{ background: sol.color + '25' }}
                            >
                                🚀
                            </div>
                            <h3 className="font-nunito font-black text-2xl text-[#0D1B3E] dark:text-zinc-100 mb-3">
                                Habla con un asesor hoy
                            </h3>
                            <p className="text-slate-600 dark:text-zinc-400 text-sm leading-relaxed mb-8">
                                Un especialista de Digyto te guiará en cada paso. Sin compromiso,
                                sin costos ocultos. Empieza en menos de 72 horas.
                            </p>
                            <div className="relative group/btn inline-block w-full">
                                <div
                                    className="absolute -inset-1 rounded-xl blur-md opacity-0 group-hover/btn:opacity-50 transition-opacity duration-300 pointer-events-none"
                                    style={{ background: sol.color }}
                                />
                                <Link
                                    href="https://wa.me/5215500000000"
                                    target="_blank"
                                    className="relative inline-flex w-full items-center justify-center gap-2 py-4 rounded-xl font-bold text-white text-sm transition-all duration-200 hover:scale-[1.02]"
                                    style={{ background: sol.color }}
                                >
                                    Hablar con un asesor
                                    <svg
                                        className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth={2.5}
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                                        />
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Bottom CTA Banner */}
            <section className="relative pb-24">
                <div
                    className="relative w-full overflow-hidden px-10 py-16 flex flex-col items-center text-center"
                    style={{ background: `linear-gradient(135deg, ${sol.color} 0%, #079ACD 100%)` }}
                >
                    <div
                        className="pointer-events-none absolute inset-0 opacity-10"
                        style={{
                            backgroundImage: 'url(/img/backgrounds/bg_atombio.png)',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                        }}
                    />
                    <div
                        className="pointer-events-none absolute inset-0 opacity-20"
                        style={{
                            background:
                                'radial-gradient(ellipse at 50% 0%, white 0%, transparent 60%)',
                        }}
                    />
                    <p className="relative z-10 uppercase font-extrabold font-nunito text-sm tracking-[0.45em] text-white/80 mb-4">
                        Hablemos
                    </p>
                    <h2 className="relative z-10 font-nunito font-black text-3xl sm:text-4xl lg:text-5xl text-white leading-tight mb-6 max-w-2xl">
                        Un experto te muestra cómo funciona en tu operación.
                    </h2>
                    <p className="relative z-10 text-white/80 text-lg max-w-xl mb-8 leading-relaxed">
                        Un asesor de Digyto te guiará sin compromiso y resolverá tus dudas sobre
                        cómo {sol.title} puede transformar tu operación.
                    </p>
                    <Link
                        href="https://wa.me/5215500000000"
                        target="_blank"
                        className="relative z-10 inline-flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-sm bg-white transition-transform duration-200 hover:scale-[1.03]"
                        style={{ color: sol.color, boxShadow: '0 12px 35px -8px rgba(0,0,0,0.25)' }}
                    >
                        Contactar con un asesor
                        <svg
                            className="w-4 h-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2.5}
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                            />
                        </svg>
                    </Link>
                </div>
            </section>
        </main>
    )
}
