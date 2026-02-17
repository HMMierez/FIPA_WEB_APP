import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { Shield, Heart, GraduationCap, Scale, Landmark, Gift } from "lucide-react";

const benefits = [
    {
        icon: <Scale className="w-8 h-8" />,
        title: "Cobertura Legal",
        desc: "Asesoramiento jurídico para trámites de Fichero de Culto, personerías y actas de comisión directiva.",
    },
    {
        icon: <Landmark className="w-8 h-8" />,
        title: "Respaldo Institucional",
        desc: "Certificación oficial ante organismos gubernamentales y otras instituciones nacionales e internacionales.",
    },
    {
        icon: <GraduationCap className="w-8 h-8" />,
        title: "Capacitación Continua",
        desc: "Acceso a seminarios, talleres y conferencias de formación teológica y administrativa ministerial.",
    },
    {
        icon: <Heart className="w-8 h-8" />,
        title: "Asistencia Social",
        desc: "Programas de ayuda mutua y convenios de salud para pastores y sus familias en situaciones críticas.",
    },
    {
        icon: <Shield className="w-8 h-8" />,
        title: "Seguridad Ministerial",
        desc: "Soporte espiritual y preventivo para la protección del ministro y de la congregación local.",
    },
    {
        icon: <Gift className="w-8 h-8" />,
        title: "Convenios Exclusivos",
        desc: "Descuentos en librerías, hoteles y servicios relacionados con la actividad pastoral.",
    },
];

export default function BeneficiosPage() {
    return (
        <div className="min-h-screen flex flex-col font-sans">
            <Navbar />

            <main className="flex-1">
                {/* Premium Header Hero */}
                <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 lg:pt-48 lg:pb-36 overflow-hidden">
                    <div className="absolute inset-0 -z-10 bg-slate-900">
                        <div className="absolute inset-0 bg-celeste-gradient opacity-[0.1]"></div>
                    </div>

                    <div className="container px-4 mx-auto text-center relative z-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full border border-white/10 backdrop-blur-md mb-8">
                            <Gift className="w-3.5 h-3.5 text-sky-400" />
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-sky-400">Servicios Federales</span>
                        </div>
                        <h1 className="text-4xl sm:text-5xl md:text-8xl font-black text-white tracking-tighter italic leading-none mb-6 md:mb-8 uppercase">Beneficios <span className="text-sky-500">FIPA</span></h1>
                        <p className="text-lg md:text-2xl text-slate-400 max-w-3xl mx-auto font-medium leading-relaxed">
                            Ser parte de la Federación significa contar con el apoyo necesario <br className="hidden md:block" />
                            <span className="text-white font-black italic">para que su ministerio crezca de forma sólida y profesional.</span>
                        </p>
                    </div>
                </section>

                <section className="py-20 md:py-32 bg-white relative">
                    <div className="container px-4 mx-auto">
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                            {benefits.map((item, i) => (
                                <div key={i} className="p-8 md:p-10 rounded-[2.5rem] border border-slate-100 bg-white shadow-sm hover:shadow-2xl transition-all group hover:-translate-y-1">
                                    <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-sky-50 flex items-center justify-center text-sky-600 mb-6 md:mb-8 group-hover:bg-sky-600 group-hover:text-white transition-all shadow-sm">
                                        {item.icon}
                                    </div>
                                    <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-4 italic tracking-tight uppercase group-hover:text-sky-600 transition-colors">{item.title}</h3>
                                    <p className="text-slate-500 text-sm md:text-base font-medium leading-relaxed">
                                        {item.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Premium Final CTA section */}
                <section className="py-20 md:py-32 bg-slate-50 border-y border-slate-100">
                    <div className="container px-4 mx-auto">
                        <div className="max-w-5xl mx-auto rounded-[3rem] md:rounded-[4rem] bg-slate-900 p-8 md:p-12 lg:p-20 text-white relative overflow-hidden shadow-2xl border border-white/5">
                            <div className="absolute inset-0 bg-celeste-gradient opacity-5"></div>
                            <div className="relative z-10 text-center space-y-8 md:y-10">
                                <div className="space-y-4">
                                    <h2 className="text-4xl md:text-5xl font-black italic tracking-tighter leading-none">¿Aún no es <span className="text-sky-400">miembro</span>?</h2>
                                    <p className="text-lg md:text-xl text-slate-400 font-medium max-w-2xl mx-auto">
                                        Súmate hoy a la federación de iglesias autónomas más representativa del país y acceda a todos estos beneficios institucionales.
                                    </p>
                                </div>
                                <div className="flex flex-col sm:flex-row justify-center gap-4 md:gap-6">
                                    <button className="h-14 md:h-16 px-8 md:px-12 bg-sky-500 hover:bg-sky-600 text-white rounded-2xl md:rounded-3xl font-black text-xs md:text-sm uppercase tracking-widest transition-all shadow-lg active:scale-95 border-b-4 border-sky-700">
                                        Iniciar Proceso de Afiliación
                                    </button>
                                    <button className="h-14 md:h-16 px-8 md:px-12 border-2 border-white/10 text-white rounded-2xl md:rounded-3xl font-black text-xs md:text-sm uppercase tracking-widest hover:bg-white/5 transition-all active:scale-95">
                                        Consultar Requisitos
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
