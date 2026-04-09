import React from 'react'
import { Plus_Jakarta_Sans, Nunito } from 'next/font/google'
import { Header } from '@/components/Header'
import { ThemeProvider } from '@/components/ThemeProvider'
import Footer from '@/components/Footer'
import './styles.css'

const jakarta = Plus_Jakarta_Sans({
    subsets: ['latin'],
    variable: '--font-jakarta',
    display: 'swap',
})

const nunito = Nunito({
    subsets: ['latin'],
    variable: '--font-nunito',
    display: 'swap',
})

export const metadata = {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SERVER_URL || 'https://digyto.com'),
    description: 'Digyto — Soluciones digitales para transformar tu negocio.',
    title: 'Digyto',
    alternates: {
        canonical: 'https://digyto.mx',
    },
}

export default async function RootLayout(props: { children: React.ReactNode }) {
    const { children } = props

    return (
        <html
            lang="es"
            suppressHydrationWarning
            className={`${jakarta.variable} ${nunito.variable}`}
        >
            <link rel="icon" href="logos/favicon.ico" />
            <body
                suppressHydrationWarning
                className="font-jakarta bg-white text-zinc-900 antialiased min-h-screen dark:bg-[#0F172D] dark:text-zinc-100 transition-colors duration-300"
            >
                <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
                    <Header />
                    <main className="mt-20 lg:mt-40">{children}</main>
                    <Footer />
                </ThemeProvider>
            </body>
        </html>
    )
}
