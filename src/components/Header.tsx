'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useState } from 'react'

const navLinks = [
  { href: '/', label: 'Inicio' },
  { href: '/nosotros', label: 'Nosotros' },
  { href: '/soluciones', label: 'Soluciones' },
  { href: '/casos-de-exito', label: 'Casos de Éxito' },
]

export function Header() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800 h-16">
      <div className="flex items-center justify-between max-w-5xl mx-auto px-6 h-full">
        {/* Logo */}
        <Link
          href="/"
          className="text-xl font-black tracking-tight bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent"
        >
          DIGYTO
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-3.5 py-2 rounded-md text-[15px] transition-colors ${
                pathname === link.href
                  ? 'text-zinc-100 bg-zinc-800'
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contacto"
            className="ml-2 px-5 py-2 rounded-md text-[15px] font-semibold bg-violet-600 text-white hover:opacity-85 transition-opacity"
          >
            Contáctanos
          </Link>
        </nav>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 bg-transparent border-0 cursor-pointer p-1"
          aria-label="Abrir menú"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="block w-6 h-0.5 bg-zinc-100 rounded" />
          <span className="block w-6 h-0.5 bg-zinc-100 rounded" />
          <span className="block w-6 h-0.5 bg-zinc-100 rounded" />
        </button>
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <div className="md:hidden bg-zinc-900 border-t border-zinc-800 px-6 py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`px-3.5 py-2 rounded-md text-[15px] transition-colors ${
                pathname === link.href
                  ? 'text-zinc-100 bg-zinc-800'
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contacto"
            onClick={() => setMenuOpen(false)}
            className="mt-2 px-5 py-2 rounded-md text-[15px] font-semibold bg-violet-600 text-white text-center hover:opacity-85 transition-opacity"
          >
            Contáctanos
          </Link>
        </div>
      )}
    </header>
  )
}
