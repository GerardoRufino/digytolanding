import React from 'react'
import { Metadata } from 'next'
import ServiciosClient from './ServiciosClient'

export const metadata: Metadata = {
    title: 'Servicios — Digyto',
    description:
        'Conoce todos los servicios que Digyto ofrece para transformar digitalmente tu empresa.',
}

export default function ServiciosPage() {
    return <ServiciosClient />
}
