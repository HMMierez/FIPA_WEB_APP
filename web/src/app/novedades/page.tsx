import Link from "next/link";
import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { Calendar, ArrowRight, Newspaper, Bell } from "lucide-react";

const newsItems = [
    {
        id: 1,
        date: "12 Feb 2026",
        title: "Gran Encuentro Nacional de Pastores en Córdoba",
        excerpt: "Se definió la agenda de trabajo para el primer semestre del año con la participación de delegados de todo el país.",
        category: "Eventos",
    },
    {
        id: 2,
        date: "05 Feb 2026",
        title: "Nueva Credencial Digital: Tutorial de Uso",
        excerpt: "Lanzamos una guía paso a paso para que todos los afiliados puedan descargar y utilizar su nueva identificación.",
        category: "Institucional",
    },
    {
        id: 3,
        date: "28 Ene 2026",
        title: "Convenio con Universidades por Becas Teológicas",
        excerpt: "Se firmaron acuerdos para que los hijos de pastores afiliados puedan acceder a descuentos en formación superior.",
        category: "Beneficios",
    },
];

export default function NovedadesPage() {
    return (
        <div className="min-h-screen flex flex-col font-sans selection:bg-sky-500 selection:text-white">
            <Navbar />

            <main className="flex-1">
                {/* Premium Header/Identity Hero */}
                <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 lg:pt-48 lg:pb-36 overflow-hidden">
                    <div className="absolute inset-0 -z-10 bg-slate-900">
                        <div className="absolute inset-0 bg-celeste-gradient opacity-[0.1]"></div>
                    </div>

                    <div className="container px-4 mx-auto text-center relative z-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full border border-white/10 backdrop-blur-md mb-8">
                            <Bell className="w-3.5 h-3.5 text-sky-400" />
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-sky-400">Actualidad Federal</span>
                        </div>
                        <h1 className="text-4xl sm:text-5xl md:text-8xl font-black text-white tracking-tighter italic leading-none mb-6 md:mb-8 uppercase">
                            Novedades <span className="text-sky-500">FIPA</span>
                        </h1>
                        <p className="text-lg md:text-2xl text-slate-400 max-w-3xl mx-auto font-medium leading-relaxed">
                            Manténgase informado sobre el accionar de la Federación, <br className="hidden md:block" />
                            <span className="text-white font-black italic">eventos nacionales y comunicados oficiales.</span>
                        </p>
                    </div>
                </section>

                <section className="py-20 md:py-32 relative">
                    <div className="container px-4 mx-auto">
                        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
                            {newsItems.map((news) => (
                                <article key={news.id} className="group flex flex-col bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                                    {/* Image Placeholder with Identity */}
                                    <div className="aspect-[4/3] bg-slate-100 relative overflow-hidden">
                                        <div className="absolute inset-0 bg-celeste-gradient opacity-10"></div>
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <Newspaper className="w-12 h-12 text-slate-300 group-hover:text-sky-400 group-hover:scale-110 transition-all duration-500" />
                                        </div>
                                        {/* Category Tag */}
                                        <div className="absolute top-6 left-6 inline-flex items-center px-3 py-1 rounded-full bg-slate-900/10 backdrop-blur-md border border-white/20 text-slate-900 text-[10px] font-black uppercase tracking-widest">
                                            {news.category}
                                        </div>
                                    </div>

                                    <div className="p-8 flex-1 flex flex-col">
                                        <div className="flex items-center gap-2 text-xs font-bold text-sky-600 uppercase tracking-widest mb-4">
                                            <Calendar className="w-3.5 h-3.5" />
                                            <span>{news.date.toUpperCase()}</span>
                                        </div>

                                        <h3 className="text-2xl font-black text-slate-900 mb-4 italic leading-tight group-hover:text-sky-600 transition-colors">
                                            {news.title}
                                        </h3>

                                        <p className="text-slate-500 text-sm font-medium leading-relaxed mb-8 flex-1">
                                            {news.excerpt}
                                        </p>

                                        <Link
                                            href={`/novedades/${news.id}`}
                                            className="inline-flex items-center gap-2 text-sm font-black text-slate-900 uppercase tracking-widest hover:text-sky-600 transition-colors group/link"
                                        >
                                            Leer Noticia Completa
                                            <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                                        </Link>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
