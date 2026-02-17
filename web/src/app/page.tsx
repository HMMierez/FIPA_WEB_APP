import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, ShieldCheck, Zap, Newspaper, Gift, Mail, MessageSquare, Calendar as CalendarIcon, Camera, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { ContactForm } from "@/components/shared/contact-form";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans text-foreground tracking-tight">
      <Navbar />

      <main className="flex-1">
        {/* Premium Hero Section */}
        <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 lg:pt-48 lg:pb-36 overflow-hidden">
          {/* Enhanced Background with Flag Flow */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-celeste-gradient opacity-[0.10]"></div>
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,_#ffffff_0%,_transparent_70%)]"></div>
          </div>

          <div className="container px-4 mx-auto grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
              <div className="inline-flex items-center rounded-full border border-sky-200 bg-white/60 backdrop-blur-md px-4 py-1.5 text-xs font-black text-sky-700 uppercase tracking-[0.2em] shadow-sm">
                <span className="flex h-2 w-2 rounded-full bg-sky-500 mr-2 animate-pulse"></span>
                Juan 17:21 "Para que todos sean uno..."
              </div>
              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-slate-900 leading-[0.95] tracking-tighter italic uppercase">
                  FEDERACIÓN <br />
                  <span className="text-sky-600 drop-shadow-sm">IGLESIAS PENTECOSTALES</span> <br />
                  <span className="text-slate-800 text-3xl md:text-5xl block mt-2">AUTÓNOMAS</span>
                </h1>
                <p className="text-xl md:text-2xl text-slate-500 max-w-lg leading-relaxed font-medium">
                  Una entidad de Servicio, Honestidad y Vocación por la Amada Iglesia del Señor. <span className="text-sky-700 font-bold">Respaldo y Cobertura</span> desde 1983.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button size="lg" className="h-14 md:h-16 px-8 md:px-12 text-base md:text-lg rounded-2xl md:rounded-3xl bg-slate-900 hover:bg-slate-800 text-white font-black shadow-2xl shadow-slate-900/20 border-b-4 border-slate-700 transition-all active:scale-95 group" asChild>
                  <Link href="/afiliarse">
                    Afiliarse Ahora
                    <ArrowRight className="ml-3 h-5 w-5 md:h-6 md:w-6 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="h-14 md:h-16 px-8 md:px-12 text-base md:text-lg rounded-2xl md:rounded-3xl border-slate-200 bg-white hover:bg-sky-50 font-black text-slate-600 transition-all border-b-4 active:scale-95" asChild>
                  <Link href="/login">
                    Panel Afiliados
                  </Link>
                </Button>
              </div>
            </div>

            {/* Feature Highlight / Fipa Joven Teaser */}
            <div className="relative animate-in fade-in zoom-in duration-1000 delay-300">
              <Link href="/fipa-joven" className="block p-10 md:p-14 rounded-[4rem] bg-slate-900 text-white shadow-[0_32px_64px_-12px_rgba(0,0,0,0.3)] overflow-hidden relative group transition-all hover:scale-[1.01] border border-white/10">
                <div className="absolute inset-0 bg-celeste-gradient opacity-10 group-hover:opacity-20 transition-opacity"></div>
                <div className="relative z-10 space-y-6">
                  <div className="w-16 h-16 rounded-2xl bg-sky-500 flex items-center justify-center shadow-lg shadow-sky-500/40">
                    <Zap className="w-8 h-8 text-white animate-pulse" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-4xl md:text-5xl font-black italic uppercase tracking-tighter leading-none">FIPA <span className="text-sky-400">Joven</span></h2>
                    <p className="text-lg md:text-xl font-medium text-slate-400">El futuro del ministerio se construye hoy. Únete a la red generacional.</p>
                  </div>
                  <div className="inline-flex items-center font-black text-sm uppercase tracking-widest text-sky-400 group-hover:text-white transition-all pt-4">
                    Explorar Movimiento <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
                {/* Sol de Mayo Pattern */}
                <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-white/5 rounded-full border border-white/5 pointer-events-none"></div>
              </Link>
            </div>
          </div>
        </section>

        {/* Why Join Section - Premium Institutional Appeal */}
        <section className="py-32 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          <div className="container px-4 mx-auto">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div className="relative group">
                <div className="absolute -inset-4 bg-sky-100/50 rounded-[4rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative aspect-[4/3] rounded-[3.5rem] bg-slate-50 overflow-hidden shadow-2xl border border-slate-100">
                  <div className="absolute inset-0 bg-celeste-gradient opacity-[0.05]"></div>
                  <div className="absolute inset-0 flex items-center justify-center p-12 text-center">
                    <div className="space-y-6">
                      <ShieldCheck className="w-20 h-20 text-sky-600 mx-auto opacity-20" />
                      <p className="text-3xl font-black text-slate-400 italic uppercase tracking-tighter leading-none">
                        Respaldo <br /> Institucional <br /> & Cobertura Legal
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-12">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-50 rounded-full border border-sky-100">
                    <CheckCircle2 className="w-3.5 h-3.5 text-sky-600" />
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-sky-600">Servicio Federal</span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter italic leading-none">¿En qué consiste el servicio de <span className="text-sky-600">FIPA</span>?</h2>
                  <p className="text-lg md:text-xl text-slate-500 leading-relaxed font-medium">
                    Nuestro servicio consiste en unir, ayudar, formar, animar, fortalecer y representar a las iglesias de Argentina, de cualquier denominación.
                  </p>
                </div>

                <div className="grid gap-8">
                  {[
                    { title: "Respaldo Legal y Administrativo", desc: "Ayuda en aspectos legales, administrativos y doctrinales, tanto para iglesias nacientes como establecidas.", icon: ShieldCheck },
                    { title: "Docencia y Capacitación", desc: "Seminarios, congresos, charlas y talleres con ministros y profesionales idóneos.", icon: Zap },
                    { title: "Comunión Sincera", desc: "Un 'plus' maravilloso de interacción donde no hay competencia, sino un espíritu de unidad.", icon: Gift }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-6 group">
                      <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-sky-600 border border-slate-100 shadow-sm group-hover:bg-sky-600 group-hover:text-white transition-all">
                        <item.icon className="w-7 h-7" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-2xl font-black text-slate-900 tracking-tight italic">{item.title}</h3>
                        <p className="text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Coverage Section - New! */}
        <section className="py-20 bg-slate-50 relative overflow-hidden">
          <div className="container px-4 mx-auto text-center space-y-12">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter italic uppercase">Cobertura <span className="text-sky-600">Nacional</span></h2>
              <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto font-medium">
                El árbol creció y a su sombra se cobijaron muchos. FIPA cuenta con delegaciones y socios en todo el país.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 max-w-4xl mx-auto">
              {[
                "Córdoba", "Rosario", "Mendoza", "Salta", "San Juan",
                "Tucumán", "Formosa", "La Pampa", "La Rioja", "Entre Ríos",
                "Misiones", "Santiago del Estero", "Neuquén", "Chubut",
                "Santa Fe", "Río Negro", "Chaco", "San Luis", "Buenos Aires"
              ].map((province, i) => (
                <span key={i} className="text-lg md:text-xl text-slate-500 font-black italic tracking-tight hover:text-sky-600 transition-colors cursor-default">
                  {province}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Quick Gallery Preview */}
        <section className="py-20 md:py-32 relative overflow-hidden">
          <div className="container px-4 mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
              <div className="space-y-4 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-50 rounded-full border border-sky-100">
                  <Camera className="w-3.5 h-3.5 text-sky-600" />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-sky-600">Archivo Institucional</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter italic leading-none">Fotos de la <span className="text-sky-600">Federación</span></h2>
                <p className="text-slate-500 font-medium text-base md:text-lg max-w-xl">Retratos de nuestra comunidad en acción, congresos y celebraciones federales.</p>
              </div>
              <Button variant="ghost" className="text-sky-600 font-black hover:bg-sky-50 px-6 h-12 rounded-2xl transition-all uppercase tracking-widest text-[10px]" asChild>
                <Link href="/fotos">Explorar Galería Completa <ArrowRight className="ml-2 w-4 h-4" /></Link>
              </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square bg-slate-50 rounded-[3rem] border border-slate-100 overflow-hidden relative group cursor-pointer shadow-sm hover:shadow-xl transition-all hover:-translate-y-1">
                  <div className="absolute inset-0 bg-sky-600/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10 backdrop-blur-[2px]">
                    <Camera className="text-white w-10 h-10 drop-shadow-lg" />
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center text-slate-400 font-black text-[10px] uppercase tracking-widest">
                    Imagen FIPA #{i}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Feature Grid - Services & Links */}
        <section className="py-20 md:py-32 relative overflow-hidden">
          <div className="container px-4 mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Novedades Card */}
              <Link href="/novedades" className="group p-10 rounded-[3rem] bg-white border border-slate-100 hover:border-sky-200 transition-all shadow-sm hover:shadow-2xl flex flex-col items-start gap-6 relative overflow-hidden">
                <div className="w-14 h-14 rounded-2xl bg-sky-50 flex items-center justify-center text-sky-600 group-hover:bg-sky-600 group-hover:text-white transition-all shadow-sm">
                  <Newspaper className="w-7 h-7" />
                </div>
                <div className="space-y-2 relative z-10">
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight italic uppercase">Novedades</h3>
                  <p className="text-sm text-slate-500 font-medium leading-relaxed">Últimas noticias, circulares y eventos nacionales de la federación.</p>
                </div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-sky-600 group-hover:text-sky-700 mt-auto pt-4 flex items-center gap-2">
                  Ver Noticias <ChevronRight className="w-3 h-3" />
                </span>
              </Link>

              {/* Beneficios Card */}
              <Link href="/beneficios" className="group p-10 rounded-[3rem] bg-white border border-slate-100 hover:border-sky-200 transition-all shadow-sm hover:shadow-2xl flex flex-col items-start gap-6 relative overflow-hidden">
                <div className="w-14 h-14 rounded-2xl bg-sky-50 flex items-center justify-center text-sky-600 group-hover:bg-sky-600 group-hover:text-white transition-all shadow-sm">
                  <Gift className="w-7 h-7" />
                </div>
                <div className="space-y-2 relative z-10">
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight italic uppercase">Beneficios</h3>
                  <p className="text-sm text-slate-500 font-medium leading-relaxed">Gestión administrativa, asesoría jurídica y convenios especiales.</p>
                </div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-sky-600 group-hover:text-sky-700 mt-auto pt-4 flex items-center gap-2">
                  Acerca de <ChevronRight className="w-3 h-3" />
                </span>
              </Link>

              {/* Identidad Card */}
              <Link href="/quienes-somos" className="group p-10 rounded-[3rem] bg-white border border-slate-100 hover:border-sky-200 transition-all shadow-sm hover:shadow-2xl flex flex-col items-start gap-6 relative overflow-hidden">
                <div className="w-14 h-14 rounded-2xl bg-sky-50 flex items-center justify-center text-sky-600 group-hover:bg-sky-600 group-hover:text-white transition-all shadow-sm">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <div className="space-y-2 relative z-10">
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight italic uppercase">Identidad</h3>
                  <p className="text-sm text-slate-500 font-medium leading-relaxed">Nuestra historia, misión y valores como entidad nacional desde 1983.</p>
                </div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-sky-600 group-hover:text-sky-700 mt-auto pt-4 flex items-center gap-2">
                  Conócenos <ChevronRight className="w-3 h-3" />
                </span>
              </Link>

              {/* Afiliarse Card - Highlighted */}
              <Link href="/afiliarse" className="group p-10 rounded-[3rem] bg-slate-900 text-white shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all flex flex-col items-start gap-6 border-b-8 border-sky-600 relative overflow-hidden">
                <div className="absolute inset-0 bg-celeste-gradient opacity-5 group-hover:opacity-10 transition-opacity"></div>
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-sky-400 group-hover:bg-sky-500 group-hover:text-white transition-all shadow-sm">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div className="space-y-2 relative z-10">
                  <h3 className="text-2xl font-black tracking-tight italic uppercase">Afiliarse</h3>
                  <p className="text-sm text-slate-400 font-medium leading-relaxed">Comience el proceso de registro y obtenga su legajo federal hoy mismo.</p>
                </div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-sky-400 group-hover:text-white mt-auto pt-4 flex items-center gap-2 relative z-10">
                  Iniciar Registro <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* Contact Section - Final CTA */}
        <section className="py-20 md:py-32 relative overflow-hidden">
          <div className="container px-4 mx-auto">
            <div className="max-w-6xl mx-auto rounded-[3rem] md:rounded-[4rem] bg-slate-900 p-8 md:p-12 lg:p-24 text-white relative overflow-hidden shadow-[0_32px_64px_-12px_rgba(0,0,0,0.4)] border border-white/5">
              <div className="absolute inset-0 bg-celeste-gradient opacity-5"></div>
              <div className="absolute -top-24 -right-24 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl"></div>

              <div className="relative z-10 grid lg:grid-cols-2 gap-20 items-center">
                <div className="space-y-10">
                  <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full border border-white/10 backdrop-blur-md">
                      <Mail className="w-3.5 h-3.5 text-sky-400" />
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-sky-400">Atención Federal</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter italic leading-none">¿Tiene dudas o <span className="text-sky-400">consultas</span>?</h2>
                  </div>

                  <p className="text-xl text-slate-400 font-medium leading-relaxed">
                    Nuestro equipo administrativo está para servirle. Si desea más información sobre los requisitos de afiliación o tiene alguna consulta, no dude en escribirnos.
                  </p>

                  <div className="flex items-center gap-6 p-6 bg-white/5 rounded-[2rem] border border-white/5 w-fit group hover:bg-white/10 transition-all cursor-pointer">
                    <div className="w-14 h-14 rounded-2xl bg-sky-500/20 flex items-center justify-center text-sky-400 group-hover:bg-sky-500 group-hover:text-white transition-all shadow-lg">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-[10px] uppercase font-black tracking-widest text-slate-500">Correo Electrónico</p>
                      <span className="text-xl font-bold">administracion@fipa.org.ar</span>
                    </div>
                  </div>
                </div>
                <div className="bg-white/5 p-2 rounded-[3.5rem] border border-white/10 backdrop-blur-sm shadow-inner">
                  <ContactForm />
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

function Users(props: any) {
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
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
