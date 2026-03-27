import React from 'react'
import { Header } from '@/components/Header'
import './styles.css'

export const metadata = {
  description: 'Digyto — Soluciones digitales para transformar tu negocio.',
  title: 'Digyto',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="es">
      <body className="bg-zinc-950 text-zinc-100 antialiased min-h-screen">
        <Header />
        <main>{children}</main>
      </body>
    </html>
  )
}
