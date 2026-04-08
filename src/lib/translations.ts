export const translations = {
    es: {
        nav: {
            home: 'Inicio',
            about: 'Conócenos',
            solutions: 'Soluciones',
            services: 'Servicios',
            cases: 'Casos de Éxito',
            careers: 'Únete al Equipo',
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
            services: 'Services',
            cases: 'Success Stories',
            careers: 'Join our Team',
        },
        actions: {
            contact: 'Contact Us',
        },
    },
} as const

export type LanguageCode = keyof typeof translations
