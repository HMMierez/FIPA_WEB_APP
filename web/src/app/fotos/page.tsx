import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { Camera } from "lucide-react";

export default function FotosPage() {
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
                            <Camera className="w-3.5 h-3.5 text-sky-400" />
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-sky-400">Archivo Visual</span>
                        </div>
                        <h1 className="text-4xl sm:text-5xl md:text-8xl font-black text-white tracking-tighter italic leading-none mb-6 md:mb-8 uppercase">Galería <span className="text-sky-500">Nacional</span></h1>
                        <p className="text-lg md:text-2xl text-slate-400 max-w-3xl mx-auto font-medium leading-relaxed">
                            Registros visuales de nuestra vida institucional, <br />
                            <span className="text-white font-black italic underline decoration-sky-500/30 underline-offset-8">congresos y encuentros federales.</span>
                        </p>
                    </div>
                </section>

                <section className="py-20 md:py-24 container px-4 mx-auto">
                    <div className="flex flex-col items-center justify-center p-8 md:p-20 bg-slate-50 border border-slate-200 rounded-[3rem] md:rounded-[4rem] text-slate-500 italic shadow-sm relative overflow-hidden group text-center">
                        <div className="absolute inset-0 bg-white/40"></div>
                        <Camera className="w-16 md:w-20 h-16 md:h-20 mb-6 md:mb-8 opacity-20 text-slate-900 group-hover:scale-110 transition-transform relative z-10" />
                        <p className="text-xl md:text-2xl font-black tracking-tight uppercase text-slate-900 relative z-10">Galería en Mantenimiento</p>
                        <p className="text-base md:text-lg font-medium opacity-80 relative z-10">Estamos organizando el archivo histórico de 2026.</p>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
