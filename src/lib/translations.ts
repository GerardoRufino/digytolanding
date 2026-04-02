export const translations = {
    es: {
        nav: {
            home: 'Inicio',
            about: 'Nosotros',
            solutions: 'Soluciones',
            cases: 'Casos de Éxito',
        },
        actions: {
            contact: 'Contáctanos',
        },
    },
    en: {
        nav: {
            home: 'Home',
            about: 'About Us',
            solutions: 'Solutions',
            cases: 'Success Stories',
        },
        actions: {
            contact: 'Contact Us',
        },
    },
} as const

export type LanguageCode = keyof typeof translations
