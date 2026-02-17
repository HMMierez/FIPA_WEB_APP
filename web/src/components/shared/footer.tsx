import { Facebook, Instagram, Youtube, Mail } from "lucide-react";
import Link from "next/link";

export function Footer() {
    return (
        <footer className="bg-slate-950 py-24 border-t-8 border-sky-600 relative overflow-hidden">
            {/* Subtle background detail */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/5 rounded-full -mr-48 -mt-48 blur-3xl"></div>

            <div className="container px-4 mx-auto relative z-10">
                <div className="grid md:grid-cols-4 gap-16 items-start mb-20">
                    {/* Brand/Identity */}
                    <div className="space-y-8 col-span-1 md:col-span-2">
                        <div className="flex flex-col leading-none">
                            <h3 className="text-3xl font-black text-white italic tracking-tighter">FIPA <span className="text-sky-500">2.0</span></h3>
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mt-1">Federación de Iglesias Pentecostales Autónomas</span>
                        </div>
                        <p className="text-sm text-slate-400 font-medium leading-relaxed ml-1">
                            Nuestra misión es el respaldo, la representatividad y la cobertura legal de los ministros autónomos en la República Argentina desde 1983.
                        </p>
                    </div>

                    {/* Navigation Links Shortcut */}
                    <div className="space-y-6">
                        <h4 className="text-xs font-black uppercase tracking-[0.2em] text-sky-500">Institucional</h4>
                        <nav className="flex flex-col gap-4 text-sm font-bold text-slate-400">
                            <Link href="/quienes-somos" className="hover:text-white transition-colors w-fit">Historia e Identidad</Link>
                            <Link href="/agenda" className="hover:text-white transition-colors w-fit">Agenda Nacional</Link>
                            <Link href="/novedades" className="hover:text-white transition-colors w-fit">Prensa y Noticias</Link>
                            <Link href="/beneficios" className="hover:text-white transition-colors w-fit">Beneficios Afiliados</Link>
                        </nav>
                    </div>

                    {/* Social & Contact */}
                    <div className="space-y-8">
                        <div className="space-y-6">
                            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-sky-500">Redes Sociales</h4>
                            <div className="flex items-center gap-4">
                                {[Facebook, Instagram, Youtube].map((Icon, idx) => (
                                    <Link key={idx} href="#" className="p-3 bg-white/5 rounded-xl text-slate-400 hover:text-white hover:bg-sky-600 transition-all shadow-sm">
                                        <Icon className="w-5 h-5" />
                                    </Link>
                                ))}
                            </div>
                        </div>
                        <div className="space-y-4">
                            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-sky-500">Contacto Directo</h4>
                            <div className="flex items-center gap-3 text-sm text-slate-300 group">
                                <Mail className="w-4 h-4 text-sky-500 group-hover:scale-110 transition-transform" />
                                <a href="mailto:administracion@fipa.org.ar" className="hover:text-sky-400 font-bold transition-colors">
                                    administracion@fipa.org.ar
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase font-black tracking-widest text-slate-600">
                    <p>&copy; {new Date().getFullYear()} FIPA Nacional. Todos los derechos reservados.</p>
                    <div className="flex gap-8">
                        <Link href="/privacidad" className="hover:text-slate-400 transition-colors">Privacidad</Link>
                        <Link href="/terminos" className="hover:text-slate-400 transition-colors">Términos</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
