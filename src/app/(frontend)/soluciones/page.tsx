import Link from 'next/link'
import React from 'react'

export const metadata = {
  title: 'Soluciones — Digyto',
  description: 'Conoce todas las soluciones digitales que Digyto ofrece para tu empresa.',
}

const soluciones = [
  {
    icon: '🛒',
    title: 'E-commerce',
    desc: 'Plataformas de venta online escalables, rápidas y fáciles de gestionar.',
    bullets: [
      'Catálogo de productos',
      'Pasarelas de pago',
      'Panel de administración',
      'Integraciones con ERP/WMS',
    ],
  },
  {
    icon: '📊',
    title: 'Business Intelligence',
    desc: 'Convierte tus datos en decisiones con dashboards en tiempo real.',
    bullets: [
      'Integración de fuentes',
      'Visualización interactiva',
      'Alertas automáticas',
      'Exportación de reportes',
    ],
  },
  {
    icon: '🤖',
    title: 'Automatización',
    desc: 'Elimina tareas manuales y reduce errores con flujos de trabajo inteligentes.',
    bullets: ['RPA', 'Integraciones API', 'Flujos no-code/low-code', 'Notificaciones automáticas'],
  },
  {
    icon: '📱',
    title: 'Apps Móviles',
    desc: 'Aplicaciones nativas e híbridas para iOS y Android con UX de alto impacto.',
    bullets: ['iOS & Android', 'Diseño UX/UI', 'Offline-first', 'Push notifications'],
  },
  {
    icon: '☁️',
    title: 'Cloud & DevOps',
    desc: 'Infraestructura segura, escalable y de bajo costo operativo en la nube.',
    bullets: ['AWS / Azure / GCP', 'CI/CD pipelines', 'Monitoreo 24/7', 'Reducción de costos'],
  },
  {
    icon: '🔐',
    title: 'Ciberseguridad',
    desc: 'Protege tus activos digitales con las mejores prácticas del mercado.',
    bullets: [
      'Auditorías de seguridad',
      'Pentesting',
      'Políticas de acceso',
      'Cumplimiento regulatorio',
    ],
  },
]

export default function SolucionesPage() {
  return (
    <>
      {/* Page hero */}
      <section className="py-20 border-b border-zinc-800 text-center px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-zinc-100 mb-4">Soluciones</h1>
          <p className="text-lg text-zinc-400 max-w-xl mx-auto">
            Tecnología a medida para cada etapa de tu transformación digital.
          </p>
        </div>
      </section>

      {/* Grid de soluciones */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {soluciones.map((s) => (
            <div
              key={s.title}
              className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 hover:border-violet-600 transition-colors"
            >
              <span className="text-4xl block mb-4">{s.icon}</span>
              <h3 className="text-zinc-100 text-xl font-bold mb-2">{s.title}</h3>
              <p className="text-zinc-400 text-sm mb-0">{s.desc}</p>
              <ul className="list-none p-0 mt-4 flex flex-col gap-1.5">
                {s.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-zinc-400">
                    <span className="text-violet-400 shrink-0">→</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-zinc-900 border-t border-zinc-800 py-20 text-center">
        <div className="max-w-5xl mx-auto px-6 flex flex-col items-center gap-8">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-100">
            ¿Cuál solución necesitas?
          </h2>
          <Link
            href="/contacto"
            className="inline-block px-8 py-3.5 rounded-lg text-base font-semibold bg-violet-600 text-white hover:opacity-85 transition-opacity"
          >
            Hablemos
          </Link>
        </div>
      </section>
    </>
  )
}
