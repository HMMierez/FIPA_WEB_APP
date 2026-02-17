import Image from "next/image";
import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { ArrowRight, Bookmark } from "lucide-react";

export default function AboutPage() {
   return (
      <div className="min-h-screen flex flex-col font-sans text-foreground">
         <Navbar />

         <main className="flex-1">
            {/* Premium Header/Identity Hero */}
            <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 lg:pt-48 lg:pb-36 overflow-hidden">
               <div className="absolute inset-0 -z-10 bg-slate-900">
                  <div className="absolute inset-0 bg-celeste-gradient opacity-[0.1]"></div>
               </div>

               <div className="container px-4 mx-auto text-center relative z-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full border border-white/10 backdrop-blur-md mb-8">
                     <Bookmark className="w-3.5 h-3.5 text-sky-400" />
                     <span className="text-[10px] font-black uppercase tracking-[0.2em] text-sky-400">Identidad Nacional</span>
                  </div>
                  <h1 className="text-4xl sm:text-5xl md:text-8xl font-black text-white tracking-tighter italic leading-none mb-6 md:mb-8 uppercase">Quiénes <span className="text-sky-500 underline decoration-sky-500/30 underline-offset-8">Somos</span></h1>
                  <p className="text-lg md:text-2xl text-slate-400 max-w-3xl mx-auto font-medium leading-relaxed">
                     Federación de Iglesias Pentecostales Autónomas: <br />
                     <span className="text-white font-black italic">Uniendo fuerzas desde 1983.</span>
                  </p>
               </div>
            </section>

            {/* Historia & Contexto */}
            <section className="py-20 md:py-32 bg-white relative overflow-hidden">
               <div className="container px-4 mx-auto grid lg:grid-cols-2 gap-24 items-center">
                  <div className="space-y-10">
                     <div className="space-y-6">
                        <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter italic leading-none">Nuestra <span className="text-sky-600">Historia</span></h2>
                        <div className="space-y-6 text-lg md:text-xl text-slate-500 font-medium leading-relaxed">
                           <p>
                              Es una entidad de Servicio, que con Honestidad y vocación por la Amada Iglesia del Señor, le sirve desde <strong className="text-slate-900">1983</strong> cuando un grupo de hombres con una visión de Dios y un corazón de siervo, encabezado por el presidente <strong className="text-slate-900">Ps. Joel Isachar Stefanini</strong>, decidieron decirle sí a Dios formando esta federación.
                           </p>
                           <p>
                              <em className="text-slate-800">"Zacarías 4:10, dice que algunos menospreciaron el día de los comienzos pequeños."</em> Pero un gran y noble roble comienza siendo una semilla pequeña y así, año tras año, con avances y retrocesos, pero siempre en la huella marcada por el Señor Jesucristo, se ha llegado hasta hoy.
                           </p>
                        </div>
                     </div>

                     <div className="p-8 md:p-10 bg-slate-50 border-l-8 border-sky-600 rounded-r-[2rem] italic text-slate-700 text-lg md:text-xl font-bold leading-relaxed shadow-sm">
                        "Aquí nos encuentra el Señor hoy, creyendo que todavía queda largo camino por recorrer, pero el alimento que nos da la fuerza es saber que a través de estos años, muchas iglesias fueron ayudadas."
                     </div>
                  </div>

                  <div className="relative group p-4 border border-slate-100 rounded-[4rem] bg-slate-50/50">
                     <div className="relative aspect-square w-full bg-slate-100 rounded-[3.5rem] overflow-hidden shadow-2xl">
                        <Image
                           src="/joel-stefanini.jpg"
                           alt="Pastor Joel Isachar Stefanini - Presidente Fundador FIPA"
                           fill
                           className="object-cover object-[center_15%] scale-[1.35] transition-transform duration-700 group-hover:scale-[1.45]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-60"></div>
                        <div className="absolute bottom-0 left-0 right-0 p-8 text-center">
                           <span className="text-white font-black text-xl italic uppercase tracking-widest drop-shadow-md">Ps. Joel Stefanini</span>
                           <p className="text-sky-300 text-sm font-bold uppercase tracking-widest mt-1">Presidente Fundador</p>
                        </div>
                     </div>
                  </div>
               </div>
            </section>

            {/* Misión y Valores (High Fidelity) */}
            <section className="py-20 md:py-32 bg-slate-50 relative">
               <div className="container px-4 mx-auto">
                  <div className="grid md:grid-cols-2 gap-12">
                     {/* Misión */}
                     <div className="bg-white p-8 md:p-14 rounded-[2.5rem] md:rounded-[3.5rem] shadow-sm border border-slate-100 hover:shadow-2xl transition-all hover:-translate-y-1 group">
                        <div className="flex items-center gap-6 mb-6 md:mb-8">
                           <div className="w-14 h-14 md:w-16 md:h-16 bg-sky-50 rounded-2xl flex items-center justify-center group-hover:bg-sky-600 group-hover:text-white transition-all shadow-sm">
                              <ArrowRight className="w-6 h-6 md:w-8 md:h-8 text-sky-600 transition-all -rotate-45" />
                           </div>
                           <h3 className="text-2xl md:text-3xl font-black text-slate-900 italic tracking-tight uppercase">Misión</h3>
                        </div>
                        <p className="text-slate-500 text-base md:text-lg font-medium leading-relaxed">
                           El servicio de FIPA consiste en unir, ayudar, formar, animar, fortalecer y representar a las iglesias de Argentina, de cualquier denominación, especialmente la Pentecostal. Esta ayuda se ve reflejada en los aspectos legales, administrativos y doctrinales.
                        </p>
                     </div>

                     {/* El "Plus" / Valores */}
                     <div className="bg-slate-900 text-white p-8 md:p-14 rounded-[2.5rem] md:rounded-[3.5rem] shadow-2xl group hover:-translate-y-1 transition-all relative overflow-hidden">
                        <div className="absolute inset-0 bg-celeste-gradient opacity-5"></div>
                        <div className="flex items-center gap-6 mb-6 md:mb-8 relative z-10">
                           <div className="w-14 h-14 md:w-16 md:h-16 bg-sky-500 rounded-2xl flex items-center justify-center shadow-lg shadow-sky-500/40">
                              <ArrowRight className="w-6 h-6 md:w-8 md:h-8 text-white -rotate-45" />
                           </div>
                           <h3 className="text-2xl md:text-3xl font-black italic tracking-tight uppercase">El "Plus"</h3>
                        </div>
                        <p className="text-slate-400 text-base md:text-lg font-medium leading-relaxed relative z-10">
                           Existe un "plus" maravilloso que es la comunión sincera y transparente entre iglesias y ministros, donde no hay competencia, sino que se provee y vive un espíritu de unidad <span className="text-sky-400 italic">("estimando cada uno a los demás como superiores a él mismo" - Filipenses 2:3)</span>.
                        </p>
                     </div>
                  </div>
               </div>
            </section>

         </main>

         <Footer />
      </div>
   );
}
