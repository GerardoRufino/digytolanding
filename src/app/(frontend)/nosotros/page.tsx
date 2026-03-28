import React from 'react'
import WorldMap from '@/components/WorldMap'
import ClientLogos from '@/components/ClientLogos'

export const metadata = {
    title: 'Nosotros — Digyto',
    description: 'Conoce al equipo detrás de Digyto y nuestra misión.',
}

export default function NosotrosPage() {
    return (
        <>
            {/* Page hero */}
            <section className="text-center px-6 mt-40 mx-20">
                <div className="w-full mx-auto">
                    <p className="uppercase font-extrabold font-nunito text-xl tracking-[0.5em] bg-linear-to-r from-[#0ACE9E] to-[#079ACD] bg-clip-text text-transparent">
                        Nosotros
                    </p>
                    <h1 className="text-5xl md:text-6xl font-extrabold text-slate-800 dark:text-zinc-100 mb-4 font-nunito">
                        Nuestro ADN
                    </h1>
                    <div className="flex justify-between">
                        <div className="w-4/12 my-auto">
                            <p className="text-3xl text-slate-900 dark:text-zinc-400 max-w-3xl mx-auto text-center font-nunito mt-8 mb-12">
                                Somos <b>"geeks"</b> amantes de la tecnología desde hace más de{' '}
                                <b className="underline">10 años</b>, nuestra misión es revolucionar
                                la forma en que las empresas interactúan con sus clientes, manejan
                                sus finanzas y aprovechan la transformación digital ayudándoles
                                mediante tecnologías disruptivas e innovadoras.
                            </p>
                            <img
                                src="/img/nosotros/image.png"
                                alt="10+ Años de experiencia"
                                className="w-48 h-48 mx-auto object-contain drop-shadow-2xl"
                            />
                        </div>
                        <div className="w-7/12">
                            <WorldMap />
                        </div>
                    </div>
                    <div className="mt-16">
                        <p className="text-center text-sm uppercase tracking-widest text-zinc-500 font-nunito mb-8 underline underline-offset-8 decoration-teal-400">
                            Empresas que confían en nosotros
                        </p>
                        <ClientLogos />
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="text-center px-6 mx-20 mt-32">
                <div className="flex flex-col w-full text-center mx-auto">
                    <div>
                        <p className="uppercase font-extrabold font-nunito text-xl tracking-[0.5em] bg-linear-to-r from-[#0ACE9E] to-[#079ACD] bg-clip-text text-transparent">
                            Nuestro Equipo
                        </p>
                        <h1 className="text-5xl md:text-6xl font-extrabold text-slate-800 dark:text-zinc-100 mb-4 font-nunito">
                            El talento detrás de la innovación
                        </h1>
                        <p className="text-3xl text-slate-900 dark:text-zinc-400 max-w-5xl mx-auto text-center font-nunito mt-8 mb-12">
                            El <b className="underline">éxito</b> de nuestras soluciones
                            tecnológicas está respaldado por un equipo de expertos y fundamentado en
                            principios sólidos. Conoce a quienes lideran nuestra visión y los
                            valores que rigen nuestra forma de trabajar.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 items-center my-20 pb-40">
                        <div className="flex flex-col items-center transform -translate-y-12">
                            <img
                                src="/img/nosotros/team/adriana.png"
                                alt="Adriana"
                                className="w-96 object-cover rounded-lg"
                            />
                            <p className="text-xl font-bold font-nunito">Adriana Hernández</p>
                            <p className="text-xl font-black font-nunito text-[#03B3DE]">CFO</p>
                        </div>
                        <div className="flex flex-col items-center transform translate-y-12">
                            <img
                                src="/img/nosotros/team/angel.png"
                                alt="Angel"
                                className="w-56 object-contain rounded-lg"
                            />
                            <p className="text-xl font-bold font-nunito">Angel de Jesus</p>
                            <p className="text-xl font-black font-nunito text-[#03B3DE]">
                                IT Manager
                            </p>
                        </div>
                        <div className="flex flex-col items-center transform -translate-y-12">
                            <img
                                src="/img/nosotros/team/felipe.png"
                                alt="Felipe"
                                className="w-64 h-64 object-contain rounded-lg"
                            />
                            <p className="text-xl font-bold font-nunito">Felipe Ramírez</p>
                            <p className="text-xl font-black font-nunito text-[#03B3DE]">
                                CEO / CTO
                            </p>
                        </div>
                        <div className="flex flex-col items-center transform translate-y-12">
                            <img
                                src="/img/nosotros/team/vera.png"
                                alt="Vera"
                                className="w-64 h-64 object-cover rounded-lg"
                            />
                            <p className="text-xl font-bold font-nunito">Miguel Angel Vera</p>
                            <p className="text-xl font-black font-nunito text-[#03B3DE]">
                                Head of Engineering
                            </p>
                        </div>
                        <div className="flex flex-col items-center transform -translate-y-12">
                            <img
                                src="/img/nosotros/team/vania.png"
                                alt="Vania"
                                className="w-64 h-64 object-contain rounded-lg"
                            />
                            <p className="text-xl font-bold font-nunito">Vania Lidia Torres</p>
                            <p className="text-xl font-black font-nunito text-[#03B3DE]">
                                Sales Manager
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Valores */}
            <section className="bg-zinc-900 border-t border-zinc-800 py-20">
                <div className="max-w-5xl mx-auto px-6">
                    <h2 className="text-center text-3xl md:text-4xl font-bold text-zinc-100 mb-12">
                        Nuestros valores
                    </h2>
                </div>
            </section>
        </>
    )
}
