"use client";

import {
    CreditCard,
    Files,
    Bell,
    ArrowUpRight,
    CheckCircle2,
    Calendar,
    AlertCircle,
    Church,
    ShieldCheck,
    Receipt,
    Globe,
    UserCircle,
    HelpCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { useApp } from "@/context/AppContext";

export default function DashboardPage() {
    const { members } = useApp();
    const pastor = members.find(m => m.id === "P002") || members[0];
    const isVigente = pastor.status === 'Activo';

    return (
        <div className="space-y-10 animate-in fade-in duration-1000 max-w-7xl mx-auto">
            {/* Header / National Banner */}
            <section className="relative overflow-hidden rounded-[4rem] bg-white p-10 md:p-14 text-slate-900 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.05)] border border-slate-100 animate-in zoom-in-95 duration-700">
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 w-1/3 h-full opacity-[0.03] pointer-events-none grayscale">
                    <Image src="/logo.png" alt="Institutional" width={400} height={400} className="rotate-12 translate-x-20 -translate-y-20" />
                </div>
                <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-sky-400 via-sky-200 to-sky-400 opacity-30"></div>

                <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
                    <div className="space-y-4">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-sky-50 rounded-full border border-sky-100">
                            <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse"></span>
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-sky-700">FIPA República Argentina</span>
                        </div>
                        <div className="space-y-1">
                            <h1 className="text-4xl md:text-5xl font-black tracking-tighter italic text-slate-900">Hola, Pastor <span className="text-sky-600">{pastor.name.split(' ')[0]}</span></h1>
                            <p className="text-slate-500 font-bold flex items-center gap-2 text-lg font-sans">
                                <Church className="w-5 h-5 text-sky-400" />
                                {pastor.church}
                            </p>
                        </div>
                    </div>
                    <Link href="/portal/credencial">
                        <Button className="rounded-2xl bg-sky-600 text-white hover:bg-sky-500 shadow-xl shadow-sky-900/20 font-black px-10 py-7 h-auto text-base group border-b-4 border-sky-800 transition-all active:scale-95 active:border-b-0 active:translate-y-1">
                            Mi Credencial Digital
                            <ArrowUpRight className="ml-3 w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </Button>
                    </Link>
                </div>
            </section>

            {/* Status Quick-Bar / Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-7 rounded-[2.5rem] border border-slate-100 shadow-[0_15px_30px_-10px_rgba(0,0,0,0.03)] flex items-center gap-6 group hover:border-sky-200 hover:shadow-xl hover:shadow-sky-900/5 transition-all duration-500">
                    <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                        <ShieldCheck className="w-7 h-7" />
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Estado Federal</p>
                        <p className={`font-black text-sm italic mt-1 ${isVigente ? 'text-emerald-600' : 'text-amber-500'}`}>
                            {isVigente ? 'VIGENTE / ACTIVO' : 'TRAMITE PENDIENTE'}
                        </p>
                    </div>
                </div>
                <div className="bg-white p-7 rounded-[2.5rem] border border-slate-100 shadow-[0_15px_30px_-10px_rgba(0,0,0,0.03)] flex items-center gap-6 group hover:border-sky-200 hover:shadow-xl hover:shadow-sky-900/5 transition-all duration-500">
                    <div className="w-14 h-14 rounded-2xl bg-sky-50 flex items-center justify-center text-sky-600 shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                        <Files className="w-7 h-7" />
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Legajo Digital</p>
                        <p className="font-black text-sm text-slate-900 italic mt-1">{pastor.uploads} de {pastor.total} Documentos</p>
                    </div>
                </div>
                <div className="bg-white p-7 rounded-[2.5rem] border border-slate-100 shadow-[0_15px_30px_-10px_rgba(0,0,0,0.03)] flex items-center gap-6 group hover:border-sky-200 hover:shadow-xl hover:shadow-sky-900/5 transition-all duration-500">
                    <div className="w-14 h-14 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-600 shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                        <Receipt className="w-7 h-7" />
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Tesorería</p>
                        <p className="font-black text-sm text-slate-900 italic mt-1">Cuota Febrero: <span className="text-amber-600">Pendiente</span></p>
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="grid lg:grid-cols-12 gap-10">
                {/* News and Notifications */}
                <div className="lg:col-span-8 space-y-10">
                    <div className="bg-white/90 backdrop-blur-md rounded-[3rem] border border-slate-200 shadow-sm overflow-hidden">
                        <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                            <h2 className="text-xl font-black text-slate-900 flex items-center gap-3">
                                <Bell className="w-6 h-6 text-sky-600" />
                                Comunicados Oficiales
                            </h2>
                            <Button variant="ghost" size="sm" className="font-black text-[10px] uppercase tracking-widest text-sky-600">Historial</Button>
                        </div>
                        <div className="p-4 sm:p-8 space-y-4">
                            {[
                                {
                                    title: 'Actualización de Credenciales Federales',
                                    text: 'A partir del mes próximo, todas las credenciales se validarán mediante el nuevo sistema QR de identidad nacional.',
                                    date: 'Hoy',
                                    important: true
                                },
                                {
                                    title: 'Convocatoria a Asamblea General',
                                    text: 'Próximo encuentro federal en la Ciudad Autónoma de Buenos Aires. Revise su correo para el orden del día.',
                                    date: 'Ayer',
                                    important: false
                                },
                                {
                                    title: 'Validación de Acta Iglesia',
                                    text: 'La secretaría nacional ha verificado correctamente la documentación de su congregación.',
                                    date: '3 Feb',
                                    important: false
                                },
                            ].map((note, i) => (
                                <div key={i} className="group flex gap-6 p-6 rounded-[2rem] bg-white border border-slate-100 hover:border-sky-200 hover:shadow-xl hover:shadow-sky-900/5 transition-all">
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${note.important ? 'bg-sky-600 text-white' : 'bg-slate-50 text-slate-400 group-hover:bg-sky-50 group-hover:text-sky-600'}`}>
                                        {note.important ? <ShieldCheck className="w-6 h-6" /> : <Globe className="w-6 h-6" />}
                                    </div>
                                    <div className="flex-1 space-y-2">
                                        <div className="flex items-center justify-between">
                                            <h3 className="font-black text-slate-900 group-hover:text-sky-600 transition-colors">{note.title}</h3>
                                            <span className="text-[10px] uppercase font-black text-slate-300 tracking-widest">{note.date}</span>
                                        </div>
                                        <p className="text-sm text-slate-500 leading-relaxed font-medium">{note.text}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Quick Access Grid */}
                    <div className="grid sm:grid-cols-2 gap-6">
                        <Link href="/portal/perfil" className="p-8 rounded-[2.5rem] bg-indigo-900 text-white shadow-xl shadow-indigo-900/20 group relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform">
                                <UserCircle className="w-24 h-24" />
                            </div>
                            <div className="relative z-10 space-y-4">
                                <h3 className="text-xl font-black italic tracking-tight">Mi Perfil Ministerial</h3>
                                <p className="text-indigo-100/60 text-xs font-medium leading-relaxed">Verifique sus datos personales y antecedentes teológicos registrados.</p>
                                <div className="pt-4 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-sky-400 group-hover:gap-4 transition-all">
                                    Administrar <ArrowUpRight className="w-4 h-4" />
                                </div>
                            </div>
                        </Link>
                        <Link href="/portal/soporte" className="p-8 rounded-[2.5rem] bg-slate-900 text-white shadow-xl shadow-slate-900/20 group relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform">
                                <HelpCircle className="w-24 h-24" />
                            </div>
                            <div className="relative z-10 space-y-4">
                                <h3 className="text-xl font-black italic tracking-tight">Centro de Ayuda</h3>
                                <p className="text-slate-400 text-xs font-medium leading-relaxed">¿Dificultades con el portal? Contacte a la Secretaría Técnica Federal.</p>
                                <div className="pt-4 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-sky-400 group-hover:gap-4 transition-all">
                                    Consultar <ArrowUpRight className="w-4 h-4" />
                                </div>
                            </div>
                        </Link>
                    </div>
                </div>

                {/* Info Sidebar */}
                <div className="lg:col-span-4 space-y-10">
                    {/* Calendar Widget */}
                    <div className="bg-white/90 backdrop-blur-md p-10 rounded-[3.5rem] border border-slate-200 shadow-sm space-y-8">
                        <div className="space-y-2">
                            <p className="text-[10px] font-black text-sky-500 uppercase tracking-[0.2em]">Agenda Federal</p>
                            <h3 className="text-2xl font-black text-slate-900 italic tracking-tighter">Eventos FIPA</h3>
                        </div>
                        <div className="space-y-6">
                            {[
                                { day: '25', month: 'MAR', title: 'Asamblea Anual', location: 'Buenos Aires' },
                                { day: '12', month: 'ABR', title: 'Capacitación Pastoral', location: 'Online' },
                            ].map((event, i) => (
                                <div key={i} className="flex gap-6 items-center group cursor-pointer">
                                    <div className="w-14 h-16 rounded-2xl bg-sky-50 flex flex-col items-center justify-center border-b-4 border-sky-300 group-hover:bg-sky-600 group-hover:border-sky-800 transition-all duration-500">
                                        <span className="text-[10px] font-black text-sky-400 group-hover:text-sky-200 uppercase tracking-widest transition-colors">{event.month}</span>
                                        <span className="text-2xl font-black text-sky-600 group-hover:text-white transition-colors">{event.day}</span>
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-black text-slate-900 leading-tight group-hover:text-sky-600 transition-colors">{event.title}</p>
                                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">{event.location}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <Button variant="outline" className="w-full h-12 rounded-2xl border-slate-200 font-black text-xs uppercase tracking-widest hover:bg-sky-50 hover:border-sky-200 transition-all">
                            Ver Calendario Completo
                        </Button>
                    </div>

                    {/* Legal Info Box */}
                    <div className="p-10 rounded-[3.5rem] bg-sky-50/80 backdrop-blur-md border border-sky-100 space-y-6 relative overflow-hidden">
                        <div className="absolute -bottom-10 -right-10 opacity-[0.05] rotate-12">
                            <Image src="/logo.png" alt="Watermark" width={200} height={200} />
                        </div>
                        <h3 className="text-xl font-black text-sky-900 italic tracking-tighter">Nota Federal</h3>
                        <p className="text-[11px] text-sky-800/60 leading-relaxed font-bold italic">
                            "Recordamos a todos los ministros que su credencial es un instrumento de identidad ministerial, no habilita para actos administrativos o financieros en nombre de esta Federación sin autorización expresa de la Comisión Directiva."
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
