import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'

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
        features: { icon: string; title: string; desc: string }[]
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
        tagline: 'Organiza tu fuerza de ventas y atención al cliente',
        desc: 'Acceso simple y completo de la información de tu negocio desde cualquier lugar. Organiza tu fuerza de ventas y atención al cliente de forma ágil, con visibilidad total de cada etapa del proceso comercial.',
        color: '#0ACE9E',
        logo: '/logos/digytoblue.webp',
        features: [
            {
                icon: '👥',
                title: 'Gestión de Equipos',
                desc: 'Centraliza a todo tu equipo comercial. Asigna territorios, metas y actividades desde un solo panel de control.',
            },
            {
                icon: '📍',
                title: 'Geolocalización',
                desc: 'Rastrea visitas, rutas y cumplimiento de agenda de tu fuerza de ventas en tiempo real desde el mapa.',
            },
            {
                icon: '📋',
                title: 'Checklist y Formularios',
                desc: 'Estandariza procesos de visita, levantamiento de pedidos y auditorías con formularios personalizables.',
            },
            {
                icon: '📊',
                title: 'Reportes Ejecutivos',
                desc: 'KPIs de ventas, cobertura de zona, cumplimiento de visitas y métricas de atención en tiempo real.',
            },
            {
                icon: '🔔',
                title: 'Alertas y Notificaciones',
                desc: 'Recibe alertas automáticas de clientes en riesgo, metas próximas a vencer o actividades sin completar.',
            },
            {
                icon: '📱',
                title: 'App Móvil',
                desc: 'Tu equipo de campo trabaja desde su celular. Sin internet, con sincronización automática al reconectarse.',
            },
        ],
        bullets: [
            'Cobertura de zona y rutas optimizadas',
            'App iOS y Android para fuerza de campo',
            'Modo offline con sincronización automática',
            'Gestión de pedidos y cotizaciones',
            'Seguimiento de metas individuales y por equipo',
            'Integración con ERP y sistemas de facturación',
            'Historial completo de visitas por cliente',
            'Onboarding de vendedores en menos de 1 día',
        ],
        stats: [
            { value: '+35%', label: 'Aumento en ventas' },
            { value: '-40%', label: 'Tiempo administrativo' },
            { value: '100%', label: 'Visibilidad de campo' },
            { value: '1 día', label: 'Onboarding de equipo' },
        ],
    },
    crm: {
        slug: 'crm',
        title: 'CRM Digyto',
        tagline: 'Métricas precisas y clientes en el centro de tu negocio',
        desc: 'Que sus clientes sean el centro de su negocio, con información al instante sobre desempeño y métricas. Un CRM diseñado para la realidad de las empresas latinoamericanas en crecimiento.',
        color: '#10B981',
        logo: '/logos/digytoblue.webp',
        features: [
            {
                icon: '🎯',
                title: 'Pipeline de Ventas',
                desc: 'Visualiza cada oportunidad en tu embudo. Arrastra, actualiza y pronostica cierres con total claridad en cada etapa.',
            },
            {
                icon: '📇',
                title: 'Gestión de Contactos',
                desc: 'Base de datos centralizada de clientes y prospectos con historial completo de interacciones, documentos y notas.',
            },
            {
                icon: '⚙️',
                title: 'Automatización de Flujos',
                desc: 'Secuencias automáticas de seguimiento, recordatorios, emails y tareas. Nunca más un lead sin atender.',
            },
            {
                icon: '📈',
                title: 'Reportes y Dashboards',
                desc: 'Métricas de conversión, pronósticos de venta, rendimiento por vendedor y análisis de cohortes en tiempo real.',
            },
            {
                icon: '🔗',
                title: 'Integraciones Nativas',
                desc: 'Conecta con WhatsApp, correo, DigyBot, Digyto 3C, y más de 50 herramientas populares sin código.',
            },
            {
                icon: '🔒',
                title: 'Permisos y Roles',
                desc: 'Control granular de accesos por usuario, equipo o región. Protege la información sensible de tu negocio.',
            },
        ],
        bullets: [
            'Pipeline visual de arrastrar y soltar',
            'Seguimiento automático de interacciones',
            'Integración con correo y calendario',
            'Chatbot y WhatsApp conectados al CRM',
            'Módulo de cobranza y post-venta',
            'API abierta para integraciones personalizadas',
            'Exportación a Excel y conectores BI',
            'Entrenamiento y soporte incluidos',
        ],
        stats: [
            { value: '+28%', label: 'Tasa de cierre' },
            { value: '-50%', label: 'Tiempo de seguimiento' },
            { value: '360°', label: 'Vista del cliente' },
            { value: '50+', label: 'Integraciones nativas' },
        ],
    },
    'mineria-de-datos': {
        slug: 'mineria-de-datos',
        title: 'Minería de Datos',
        tagline: 'Información valiosa convertida en decisiones inteligentes',
        desc: 'Transformamos grandes volúmenes de datos en inteligencia accionable. Centraliza la información de tu negocio y accede a ella desde cualquier lugar, con modelos predictivos que anticipan el futuro.',
        color: '#3B82F6',
        logo: '/logos/digytoblue.webp',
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
        title: 'Banca & Seguros',
        tagline: 'Transformamos la relación de bancos y aseguradoras con sus usuarios',
        desc: 'Aportamos en el diseño de flujos de datos para lograr casos de uso con impacto en la colocación de productos, el recaudo de cartera y la automatización de procesos de cumplimiento regulatorio.',
        color: '#6366F1',
        logo: '/img/home/soluciones/finanzas.svg',
        features: [
            {
                icon: '🏦',
                title: 'Colocación de Productos',
                desc: 'Flujos automatizados para ofrecer créditos, seguros y productos financieros en el momento exacto del ciclo de vida del cliente.',
            },
            {
                icon: '💳',
                title: 'Recaudo de Cartera',
                desc: 'Estrategias de cobranza preventiva y reactiva con agentes de IA, recordatorios automáticos y escalado inteligente a ejecutivos.',
            },
            {
                icon: '📊',
                title: 'Analítica de Riesgo',
                desc: 'Modelos predictivos de riesgo crediticio, detección de fraude en tiempo real y scoring dinámico basado en comportamiento.',
            },
            {
                icon: '🤖',
                title: 'Atención Automatizada',
                desc: 'Chatbots y agentes de voz para consultas de saldo, bloqueos, estados de cuenta y aclaraciones sin espera.',
            },
            {
                icon: '📋',
                title: 'Cumplimiento Regulatorio',
                desc: 'Pipelines de datos para reportes CNBV, CONDUSEF, AML y KYC. Trazabilidad completa de operaciones sospechosas.',
            },
            {
                icon: '🔐',
                title: 'Seguridad Avanzada',
                desc: 'Cifrado end-to-end, autenticación multifactor, auditorías automáticas y cumplimiento de normas de seguridad bancaria.',
            },
        ],
        bullets: [
            'Integración con core bancario (Temenos, Finacle, Cobis)',
            'Onboarding digital 100% sin papel',
            'Verificación de identidad biométrica',
            'Motor de reglas de negocio sin código',
            'Dashboard regulatorio en tiempo real',
            'Alertas automáticas de operaciones inusuales',
            'Gestión de consentimientos CNBV/SAT',
            'Soporte 24/7 para operaciones críticas',
        ],
        stats: [
            { value: '+70%', label: 'Automatización' },
            { value: '-45%', label: 'Costo por transacción' },
            { value: '99.9%', label: 'Disponibilidad' },
            { value: '<2s', label: 'Tiempo de respuesta' },
        ],
    },
    'salud-y-bienestar': {
        slug: 'salud-y-bienestar',
        title: 'Salud & Bienestar',
        tagline: 'Mejoramos la experiencia del paciente y optimizamos la operación médica',
        desc: 'Automatizamos la programación, confirmación y recordatorio de citas, seguimiento post-atención y resolución de dudas frecuentes sin saturar a tu personal médico y administrativo.',
        color: '#10B981',
        logo: '/img/home/soluciones/salud.svg',
        features: [
            {
                icon: '📅',
                title: 'Agendamiento Automático',
                desc: 'Citas 24/7 vía WhatsApp, web o voz. Confirmaciones, recordatorios y reagendamiento sin intervención de recepcionistas.',
            },
            {
                icon: '🏥',
                title: 'Seguimiento Post-Consulta',
                desc: 'Recordatorios de medicamentos, seguimiento de tratamientos y encuestas de satisfacción automáticas post-cita.',
            },
            {
                icon: '📋',
                title: 'Historial del Paciente',
                desc: 'Centralización del expediente clínico con acceso controlado para médicos, resultados de laboratorio y diagnósticos históricos.',
            },
            {
                icon: '💊',
                title: 'Gestión de Inventario',
                desc: 'Control de stock de medicamentos e insumos médicos con alertas de reposición y reportes de consumo por área.',
            },
            {
                icon: '🔔',
                title: 'Alertas Clínicas',
                desc: 'Notificaciones automáticas para pacientes de alto riesgo, revisiones periódicas y resultados de estudios disponibles.',
            },
            {
                icon: '📊',
                title: 'BI de Operación',
                desc: 'Métricas de ocupación, tiempos de espera, NPS de pacientes y rendimiento por médico en tiempo real.',
            },
        ],
        bullets: [
            'Integración con sistemas HIS/EMR existentes',
            'Telemedicina y consulta virtual integrada',
            'FHIR / HL7 compatible',
            'Envío de resultados de laboratorio por WhatsApp',
            'Consentimientos informados digitales',
            'Control de acceso por rol (médico, enfermera, admin)',
            'Reportes COFEPRIS y secretaría de salud',
            'App móvil para pacientes y personal',
        ],
        stats: [
            { value: 'Citas 24/7', label: 'Sin recepcionista' },
            { value: '-60%', label: 'No-shows' },
            { value: '+40%', label: 'Satisfacción paciente' },
            { value: '-30%', label: 'Carga administrativa' },
        ],
    },
    restaurantes: {
        slug: 'restaurantes',
        title: 'Restaurantes',
        tagline: 'Acelera pedidos y mejora la experiencia de tus comensales',
        desc: 'Gestiona reservas y pedidos vía WhatsApp de forma automática, coordina entregas a domicilio y fideliza a tus clientes con atención al instante y programas de lealtad personalizados.',
        color: '#EF4444',
        logo: '/img/home/soluciones/restaurantes.svg',
        features: [
            {
                icon: '📱',
                title: 'Pedidos por WhatsApp',
                desc: 'Menú interactivo, selección de productos, personalización y confirmación de pedido completamente automatizado vía WhatsApp.',
            },
            {
                icon: '📅',
                title: 'Reservas Automáticas',
                desc: 'Gestión de mesas en tiempo real, confirmaciones, recordatorios y lista de espera sin intervención del staff.',
            },
            {
                icon: '🚴',
                title: 'Coordinación de Delivery',
                desc: 'Integración con plataformas de delivery, tracking en tiempo real y notificaciones automáticas al cliente sobre su pedido.',
            },
            {
                icon: '🎁',
                title: 'Programa de Lealtad',
                desc: 'Puntos, recompensas, cumpleaños y ofertas personalizadas basadas en historial de visitas y preferencias del cliente.',
            },
            {
                icon: '📊',
                title: 'Control de Ventas',
                desc: 'Dashboard con ventas por turno, platillo más vendido, ticket promedio y tendencias de consumo en tiempo real.',
            },
            {
                icon: '⭐',
                title: 'Gestión de Reseñas',
                desc: 'Solicitud automática de reseñas post-visita, monitoreo de Google y redes sociales, y respuesta asistida por IA.',
            },
        ],
        bullets: [
            'Menú digital actualizable en tiempo real',
            'Integración con POS (Micros, Toast, Square)',
            'Gestión multi-sucursal desde un solo panel',
            'Encuestas de satisfacción post-pedido',
            'Campañas de remarketing automáticas',
            'Control de inventario y mermas',
            'Reportes de rendimiento por mesero o área',
            'QR de mesa para menú y pago sin contacto',
        ],
        stats: [
            { value: '+40%', label: 'Incremento en ventas' },
            { value: '-25%', label: 'Operación manual' },
            { value: '+35%', label: 'Clientes recurrentes' },
            { value: '24/7', label: 'Atención automatizada' },
        ],
    },
    retail: {
        slug: 'retail',
        title: 'Retail & E-commerce',
        tagline: 'Multiplica tus cierres de venta y fideliza a tus compradores',
        desc: 'Acompañamos a tus clientes en cada etapa del viaje de compra: consulta de catálogos en tiempo real, recuperación de carritos abandonados y soporte post-venta omnicanal.',
        color: '#F59E0B',
        logo: '/img/home/soluciones/retail.svg',
        features: [
            {
                icon: '🛒',
                title: 'Recuperación de Carritos',
                desc: 'Secuencias automáticas por WhatsApp, email y SMS para recuperar carritos abandonados con incentivos personalizados.',
            },
            {
                icon: '📦',
                title: 'Catálogo Interactivo',
                desc: 'Muestra tu inventario en tiempo real por WhatsApp o web. Filtros, variantes, precios y disponibilidad actualizados al instante.',
            },
            {
                icon: '🚚',
                title: 'Tracking de Pedidos',
                desc: 'Notificaciones automáticas de preparación, envío y entrega. El cliente siempre sabe dónde está su compra.',
            },
            {
                icon: '🔄',
                title: 'Postventa Automatizada',
                desc: 'Gestión de cambios, devoluciones y garantías sin intervención humana. Seguimiento completo hasta la resolución.',
            },
            {
                icon: '🎯',
                title: 'Personalización',
                desc: 'Recomendaciones de producto basadas en historial de compra, segmentación dinámica y campañas de cross-sell/upsell.',
            },
            {
                icon: '📊',
                title: 'Analytics de Comercio',
                desc: 'Métricas de conversión por canal, LTV de cliente, productos más rentables y análisis de estacionalidad.',
            },
        ],
        bullets: [
            'Integración con Shopify, WooCommerce, Magento',
            'Sincronización de inventario en tiempo real',
            'Pasarela de pago integrada (Stripe, Conekta, PayPal)',
            'Chatbot de ventas para WhatsApp e Instagram',
            'Gestión de devoluciones y RMA automática',
            'Programa de referidos y afiliados',
            'Segmentación de clientes por comportamiento',
            'Notificaciones push y SMS automatizadas',
        ],
        stats: [
            { value: '+50%', label: 'Conversión de leads' },
            { value: '-30%', label: 'Abandono de carrito' },
            { value: '+45%', label: 'Ticket promedio' },
            { value: '3x', label: 'Retención de clientes' },
        ],
    },
    bpo: {
        slug: 'bpo',
        title: 'BPO & Contact Centers',
        tagline: 'Infraestructura robusta para atención masiva y omnicanal',
        desc: 'Centraliza y escala la comunicación de tus campañas. Enruta interacciones inteligentemente, reduce tiempos de espera en altos volúmenes de contacto y mide el rendimiento de cada agente en tiempo real.',
        color: '#8B5CF6',
        logo: '/img/home/soluciones/bpo.svg',
        features: [
            {
                icon: '📞',
                title: 'Enrutamiento Inteligente',
                desc: 'Distribuye llamadas y chats al agente más adecuado según habilidades, idioma, historial del cliente o carga de trabajo.',
            },
            {
                icon: '🤖',
                title: 'Agentes Híbridos',
                desc: 'IA atiende el primer contacto y escala a humano con contexto completo solo cuando es necesario. Cero repetición para el cliente.',
            },
            {
                icon: '📊',
                title: 'Supervisión en Tiempo Real',
                desc: 'Monitoreo de colas, tiempos de espera, TMO, FCR y satisfacción del cliente. Dashboards para supervisores y directivos.',
            },
            {
                icon: '🎙️',
                title: 'Marcadores Predictivos',
                desc: 'Dialer predictivo, progresivo y preview para campañas outbound. Maximiza el tiempo útil de cada agente.',
            },
            {
                icon: '📝',
                title: 'Grabación y QA',
                desc: 'Grabación 100% de interacciones, transcripción automática, scoring de calidad con IA y coaching basado en datos.',
            },
            {
                icon: '🔗',
                title: 'Integración CRM',
                desc: 'CTI nativo con los principales CRMs. Pantalla emergente de cliente al recibir llamada con historial completo.',
            },
        ],
        bullets: [
            'Marcador predictivo / progresivo / preview',
            'Omnicanal: voz, chat, email, WhatsApp, RRSS',
            'IVR inteligente con reconocimiento de voz',
            'Grabación y transcripción con IA',
            'Workforce management integrado',
            'Reportes regulatorios (CONDUSEF, PROFECO)',
            'Integración con Salesforce, Dynamics, HubSpot',
            'Escalabilidad desde 10 hasta 10,000 posiciones',
        ],
        stats: [
            { value: '100%', label: 'Sin interrupciones' },
            { value: '-35%', label: 'Costo por contacto' },
            { value: '+60%', label: 'First call resolution' },
            { value: '10K+', label: 'Posiciones escalables' },
        ],
    },
    'fiscal-y-contable': {
        slug: 'fiscal-y-contable',
        title: 'Fiscal & Contable',
        tagline: 'Control total de tu cumplimiento ante el SAT y tus finanzas',
        desc: 'Sincroniza y descarga facturas automáticamente, supervisa ingresos y egresos en tiempo real, y mantén siempre positiva tu opinión de cumplimiento fiscal ante el SAT.',
        color: '#0ACE9E',
        logo: '/img/home/soluciones/contable.svg',
        features: [
            {
                icon: '🧾',
                title: 'Descarga Automática SAT',
                desc: 'Descarga masiva de CFDIs emitidos y recibidos directamente del SAT. Clasificación automática por tipo, RFC y período.',
            },
            {
                icon: '📊',
                title: 'Conciliación Bancaria',
                desc: 'Cruza estados de cuenta bancarios con tus CFDIs en segundos. Identifica diferencias y anomalías contables al instante.',
            },
            {
                icon: '📅',
                title: 'Calendario Fiscal',
                desc: 'Alertas automáticas de vencimientos de declaraciones, pagos provisionales, DIOT e ISR. Nunca más una multa por olvido.',
            },
            {
                icon: '🔍',
                title: 'Validación de Proveedores',
                desc: 'Verifica la situación fiscal de tus proveedores en el SAT en tiempo real. Detecta RFC con cancelaciones o irregularidades.',
            },
            {
                icon: '📈',
                title: 'Flujo de Efectivo',
                desc: 'Dashboard financiero con ingresos, egresos, cuentas por cobrar y pagar. Proyección de flujo de los próximos 90 días.',
            },
            {
                icon: '🤖',
                title: 'IA Contable',
                desc: 'Asistente inteligente que clasifica gastos, sugiere pólizas contables y detecta deducciones fiscales no aplicadas.',
            },
        ],
        bullets: [
            'Descarga ilimitada de CFDI SAT',
            'Validación de lista negra 69-B',
            'Generación de pólizas contables automáticas',
            'Compatible con CONTPAQi, Aspel, SAP',
            'Declaraciones pre-llenadas para contador',
            'Control de activos fijos y depreciación',
            'Firma electrónica avanzada (FIEL/e.firma)',
            'Respaldo seguro en la nube con cifrado AES-256',
        ],
        stats: [
            { value: '100%', label: 'Trazabilidad CFDI' },
            { value: '-80%', label: 'Trabajo manual contable' },
            { value: '0', label: 'Multas por vencimiento' },
            { value: 'Real-time', label: 'Situación fiscal SAT' },
        ],
    },
}

/* ─── Page ─────────────────────────────────────────────────────────────── */
export async function generateStaticParams() {
    return Object.keys(SOLUCIONES).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const sol = SOLUCIONES[slug]
    if (!sol) return {}
    return {
        title: `${sol.title} — Digyto`,
        description: sol.desc,
    }
}

export default async function SolucionPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const sol = SOLUCIONES[slug]
    if (!sol) notFound()

    return (
        <main className="relative bg-transparent min-h-screen">
            {/* Hero */}
            <section className="relative pt-20 pb-16 px-6 lg:px-16 flex flex-col items-center justify-center text-center">
                <div
                    className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[50vw] max-w-[900px] rounded-full opacity-[0.08] blur-[130px]"
                    style={{ background: sol.color }}
                />

                {/* Breadcrumb */}
                <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-zinc-500 mb-8">
                    <Link
                        href="/soluciones"
                        className="hover:text-slate-700 dark:hover:text-zinc-300 transition-colors"
                    >
                        Soluciones
                    </Link>
                    <svg
                        className="w-3 h-3"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                    <span style={{ color: sol.color }}>{sol.title}</span>
                </div>

                {/* Logo */}
                <div className="relative w-16 h-16 mb-6 rounded-2xl overflow-hidden p-2 bg-white/10 dark:bg-white/5 border border-white/20 backdrop-blur-sm">
                    <Image src={sol.logo} alt={sol.title} fill className="object-contain p-2" />
                </div>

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
                        className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-white text-sm transition-transform duration-200 hover:scale-[1.03]"
                        style={{
                            background: sol.color,
                            boxShadow: `0 12px 35px -8px ${sol.color}88`,
                        }}
                    >
                        Solicitar demo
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
                    <Link
                        href="/soluciones"
                        className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm border transition-all duration-200 hover:scale-[1.03] text-[#0D1B3E] dark:text-zinc-100 border-zinc-300 dark:border-zinc-700 hover:border-transparent"
                        style={{ ['--hover-border' as string]: sol.color }}
                    >
                        Ver todas las soluciones
                    </Link>
                </div>
            </section>

            {/* Stats */}
            <section className="relative px-6 lg:px-16 pb-16">
                <div className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6">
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
                            Todo lo que incluye {sol.title}
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {sol.features.map((f) => (
                            <div
                                key={f.title}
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
                                <div className="relative z-10">
                                    <div
                                        className="w-11 h-11 rounded-xl flex items-center justify-center text-xl mb-4"
                                        style={{ background: sol.color + '20' }}
                                    >
                                        {f.icon}
                                    </div>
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
                            Incluido en tu plan
                        </p>
                        <h2 className="font-nunito font-black text-3xl md:text-4xl text-[#0D1B3E] dark:text-zinc-100 mb-8 leading-tight">
                            Todo lo que obtienes con {sol.title}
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
                                ¿Listo para implementar {sol.title}?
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
                                    Agendar consulta gratuita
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
                        Siguiente paso
                    </p>
                    <h2 className="relative z-10 font-nunito font-black text-3xl sm:text-4xl lg:text-5xl text-white leading-tight mb-6 max-w-2xl">
                        Empieza hoy con {sol.title}.
                    </h2>
                    <p className="relative z-10 text-white/80 text-lg max-w-xl mb-8 leading-relaxed">
                        Agenda una demo personalizada y descubre cómo {sol.title} puede transformar
                        tu operación en semanas.
                    </p>
                    <Link
                        href="https://wa.me/5215500000000"
                        target="_blank"
                        className="relative z-10 inline-flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-sm bg-white transition-transform duration-200 hover:scale-[1.03]"
                        style={{ color: sol.color, boxShadow: '0 12px 35px -8px rgba(0,0,0,0.25)' }}
                    >
                        Agendar demo gratuita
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
