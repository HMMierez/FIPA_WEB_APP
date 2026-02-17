import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { Calendar } from "lucide-react";

export default function AgendaPage() {
    return (
        <div className="min-h-screen flex flex-col font-sans">
            <Navbar />
            <main className="flex-1">
                {/* Premium Header/Identity Hero */}
                <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 lg:pt-48 lg:pb-36 overflow-hidden">
                    <div className="absolute inset-0 -z-10 bg-slate-900">
                        <div className="absolute inset-0 bg-celeste-gradient opacity-[0.1]"></div>
                    </div>

                    <div className="container px-4 mx-auto text-center relative z-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full border border-white/10 backdrop-blur-md mb-8">
                            <Calendar className="w-3.5 h-3.5 text-sky-400" />
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-sky-400">Calendario Oficial</span>
                        </div>
                        <h1 className="text-4xl sm:text-5xl md:text-8xl font-black text-white tracking-tighter italic leading-none mb-6 md:mb-8 uppercase">Agenda <span className="text-sky-500">Nacional</span></h1>
                        <p className="text-lg md:text-2xl text-slate-400 max-w-3xl mx-auto font-medium leading-relaxed">
                            Próximos encuentros, asambleas y capacitaciones <br />
                            <span className="text-white font-black italic underline decoration-sky-500/30 underline-offset-8">en todo el territorio federal.</span>
                        </p>
                    </div>
                </section>

                <section className="py-20 md:py-24 container px-4 mx-auto">
                    <div className="flex flex-col items-center justify-center p-8 md:p-20 bg-slate-50 border border-slate-100 rounded-[3rem] md:rounded-[4rem] text-slate-500 italic shadow-inner relative overflow-hidden group text-center">
                        <div className="absolute inset-0 bg-celeste-gradient opacity-[0.02]"></div>
                        <Calendar className="w-16 md:w-20 h-16 md:h-20 mb-6 md:mb-8 opacity-20 text-slate-900 group-hover:scale-110 transition-transform" />
                        <p className="text-xl md:text-2xl font-black tracking-tight uppercase text-slate-900">El calendario completo de 2026</p>
                        <p className="text-base md:text-lg font-medium opacity-60">estará disponible próximamente.</p>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
