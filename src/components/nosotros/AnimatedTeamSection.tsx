import React from 'react'

const teamGrid = [
    {
        id: 'adriana',
        name: 'Adriana Hernández',
        role: 'CFO',
        imgSrc: '/img/nosotros/team/adriana.png',
        imgWidth: 373,
        imgHeight: 313,
        topOffset: '0rem',
        imgClasses: 'w-52 h-52 object-cover object-top rounded-lg',
    },
    {
        id: 'angel',
        name: 'Angel de Jesus',
        role: 'Director de TI',
        imgSrc: '/img/nosotros/team/angel.png',
        imgWidth: 281,
        imgHeight: 313,
        topOffset: '5rem',
        imgClasses: 'w-50 object-cover rounded-lg',
    },
    {
        id: 'felipe',
        name: 'Felipe Ramírez',
        role: 'CEO / CTO',
        imgSrc: '/img/nosotros/team/felipe.png',
        imgWidth: 301,
        imgHeight: 319,
        topOffset: '0rem',
        imgClasses: 'w-51 object-cover rounded-lg',
    },
    {
        id: 'miguel',
        name: 'Miguel Angel Vera',
        role: 'Director de Ingeniería',
        imgSrc: '/img/nosotros/team/miguel.png',
        imgWidth: 310,
        imgHeight: 313,
        topOffset: '5rem',
        imgClasses: 'w-52 h-52 object-cover object-top rounded-lg',
    },
    {
        id: 'vania',
        name: 'Vania Lidia Torres',
        role: 'Sales Manager',
        imgSrc: '/img/nosotros/team/vania.png',
        imgWidth: 275,
        imgHeight: 319,
        topOffset: '0rem',
        imgClasses: 'w-45 h-52 object-cover rounded-lg',
    },
]

export default function AnimatedTeamSection() {
    return (
        <section className="w-full py-20 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <p className="uppercase font-extrabold font-nunito text-sm tracking-[0.45em] bg-linear-to-r from-[#0ACE9E] to-[#079ACD] bg-clip-text text-transparent mb-4">
                    Nuestro Equipo
                </p>
                <h2 className="font-nunito font-black text-4xl sm:text-5xl md:text-6xl text-[#0D1B3E] dark:text-zinc-100 mb-6 leading-tight">
                    El talento detrás
                    <br />
                    de la innovación
                </h2>
                <p className="text-xl md:text-2xl text-slate-600 dark:text-zinc-400 font-nunito max-w-3xl mx-auto leading-relaxed">
                    El <b className="underline decoration-[#0ACE9E] underline-offset-2">éxito</b> de
                    nuestras soluciones tecnológicas está respaldado por un equipo de expertos y
                    fundamentado en principios sólidos.
                </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 items-start">
                {teamGrid.map((member) => (
                    <div
                        key={member.id}
                        className="flex flex-col items-center"
                        style={{ marginTop: member.topOffset }}
                    >
                        <img
                            src={member.imgSrc}
                            alt={member.name}
                            width={member.imgWidth}
                            height={member.imgHeight}
                            decoding="async"
                            className={member.imgClasses}
                        />
                        <div className="text-center mt-4">
                            <p className="text-base font-bold font-nunito text-[#0D1B3E] dark:text-zinc-100">
                                {member.name}
                            </p>
                            <p className="text-base font-black font-nunito text-[#03B3DE]">
                                {member.role}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
