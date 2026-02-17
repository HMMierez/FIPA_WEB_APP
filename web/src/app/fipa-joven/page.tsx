import Image from "next/image";
import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { Zap, Users, Globe, Instagram, Youtube, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FipaJovenPage() {
    return (
        <div className="min-h-screen flex flex-col font-sans selection:bg-accent selection:text-white">
            <Navbar />

            <main className="flex-1">
                {/* Youth Hero - Premium Version */}
                <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 lg:pt-48 lg:pb-36 overflow-hidden">
                    <div className="absolute inset-0 -z-10 bg-slate-900">
                        <div className="absolute inset-0 bg-celeste-gradient opacity-[0.1]"></div>
                    </div>

                    <div className="container relative z-10 px-4 mx-auto text-center text-white animate-in shadow-in-from-bottom-8 duration-1000">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/10 mb-8 animate-bounce">
                            <Zap className="w-3.5 h-3.5 text-sky-400" />
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-sky-400">Generación 2.0</span>
                        </div>
                        <h1 className="text-5xl sm:text-7xl md:text-9xl font-black italic tracking-tighter mb-6 md:mb-8 uppercase leading-none">
                            FIPA <span className="text-sky-500 underline decoration-sky-500/30 underline-offset-[16px]">JOVEN</span>
                        </h1>
                        <p className="text-xl md:text-3xl font-medium max-w-2xl mx-auto mb-12 text-slate-400 leading-relaxed italic">
                            La voz de la nueva generación pastoral. <br />
                            <span className="text-white font-black italic">Pasión, propósito y unidad federal.</span>
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-4 md:gap-6">
                            <Button size="lg" className="h-14 md:h-16 px-8 md:px-12 bg-sky-500 hover:bg-sky-600 text-white rounded-2xl md:rounded-3xl font-black text-xs md:text-sm uppercase tracking-widest transition-all shadow-lg active:scale-95 border-b-4 border-sky-700">
                                ¡Sumate al Movimiento!
                            </Button>
                            <div className="flex items-center gap-6 px-8 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-sm">
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Siganos:</span>
                                <div className="flex gap-4">
                                    <Instagram className="w-5 h-5 cursor-pointer text-slate-400 hover:text-sky-400 transition-colors" />
                                    <Youtube className="w-5 h-5 cursor-pointer text-slate-400 hover:text-sky-400 transition-colors" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Energy shapes */}
                    <div className="absolute -bottom-24 -left-20 w-80 h-80 bg-sky-500/10 rounded-full blur-[120px]"></div>
                    <div className="absolute top-20 -right-20 w-64 h-64 bg-sky-500/10 rounded-full blur-[100px]"></div>
                </section>

                {/* Dynamic Section: Lo que hacemos */}
                <section className="py-20 md:py-32 bg-white relative overflow-hidden">
                    <div className="container px-4 mx-auto">
                        <div className="grid lg:grid-cols-2 gap-24 items-center">
                            <div className="grid grid-cols-2 gap-6 relative">
                                <div className="absolute inset-0 bg-sky-50 rounded-[4rem] -m-8 -z-10 opacity-50"></div>
                                <div className="aspect-square bg-slate-900 rounded-[3rem] shadow-2xl flex flex-col items-center justify-center p-8 text-center rotate-3 border border-white/5 relative overflow-hidden group">
                                    <div className="absolute inset-0 bg-celeste-gradient opacity-5 transition-opacity group-hover:opacity-10"></div>
                                    <Zap className="w-16 h-16 text-sky-400 mb-4 mx-auto animate-pulse" />
                                    <span className="block font-black text-white uppercase text-xs tracking-widest">Energía Federal</span>
                                </div>
                                <div className="aspect-square bg-sky-500 rounded-[2.5rem] md:rounded-[3rem] shadow-2xl flex flex-col items-center justify-center p-6 md:p-8 text-center mt-8 md:mt-12 -rotate-3 border-b-8 border-sky-700 group hover:rotate-0 transition-all cursor-pointer">
                                    <Users className="w-12 h-12 md:w-16 md:h-16 text-white mb-4 mx-auto" />
                                    <span className="block font-black text-white uppercase text-[10px] md:text-xs tracking-widest">RED NACIONAL</span>
                                </div>
                            </div>

                            <div className="space-y-10">
                                <div className="space-y-6">
                                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter italic leading-none uppercase">Potenciando la <br /><span className="text-sky-600">Nueva Generación</span></h2>
                                    <p className="text-lg md:text-2xl text-slate-500 font-medium leading-relaxed italic">
                                        FIPA Joven es el espacio dedicado a capacitar, conectar y mentorear a los líderes que transformarán el futuro ministerial.
                                    </p>
                                </div>
                                <div className="grid gap-6">
                                    {[
                                        "Congresos Regionales para Jóvenes Pastores",
                                        "Mentoria con pastores de trayectoria nacional",
                                        "Laboratorio de innovación ministerial",
                                        "Plataforma de intercesión joven federal"
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center gap-4 p-4 md:p-5 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl transition-all cursor-default group">
                                            <div className="h-7 w-7 md:h-8 md:w-8 rounded-xl bg-sky-500 flex items-center justify-center text-white shadow-lg shadow-sky-500/20 group-hover:scale-110 transition-transform flex-shrink-0">
                                                <CheckCircle className="w-4 h-4 md:w-5 md:h-5" />
                                            </div>
                                            <span className="font-bold text-slate-700 tracking-tight text-sm md:text-base">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Premium Call to Action */}
                <section className="py-20 md:py-32 bg-slate-50 border-y border-slate-100">
                    <div className="container px-4 mx-auto">
                        <div className="max-w-6xl mx-auto rounded-[3rem] md:rounded-[4rem] bg-slate-900 p-8 md:p-12 lg:p-24 relative overflow-hidden text-center text-white shadow-[0_32px_64px_-12px_rgba(0,0,0,0.4)] border border-white/5">
                            <div className="absolute inset-0 bg-celeste-gradient opacity-10"></div>
                            <div className="relative z-10 space-y-8 md:y-12">
                                <div className="space-y-4">
                                    <h2 className="text-4xl md:text-6xl lg:text-7xl font-black italic tracking-tighter leading-none mb-4 uppercase">¿LISTO PARA EL <br /><span className="text-sky-500">DESAFÍO FEDERAL</span>?</h2>
                                    <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 font-medium">
                                        El futuro de la iglesia no comienza mañana, comienza hoy. Sumate a la red más vibrante de pastores jóvenes de la República Argentina.
                                    </p>
                                </div>
                                <Button size="lg" className="h-16 md:h-20 px-10 md:px-16 bg-sky-500 hover:bg-sky-600 text-white rounded-[2rem] md:rounded-[2.5rem] font-black text-lg md:text-xl uppercase tracking-widest transition-all shadow-2xl active:scale-95 border-b-8 border-sky-700 group w-full sm:w-auto">
                                    ¡ME QUIERO UNIR YA! <ArrowRight className="ml-4 w-6 h-6 md:w-8 md:h-8 group-hover:translate-x-2 transition-transform" />
                                </Button>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}

// Extra icons needed
function CheckCircle(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
    );
}
