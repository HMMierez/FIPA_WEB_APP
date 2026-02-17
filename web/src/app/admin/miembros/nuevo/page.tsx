"use client";

import { useState } from "react";
import {
    ArrowLeft,
    Save,
    UserPlus,
    Church,
    Phone,
    Mail,
    Calendar,
    CreditCard,
    Target,
    ShieldAlert,
    Zap,
    FileText,
    Database,
    ShieldCheck
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function NuevoMiembroPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Mock save logic
        setTimeout(() => {
            setLoading(false);
            router.push("/admin/miembros");
        }, 1500);
    };

    return (
        <div className="max-w-6xl mx-auto space-y-10 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            {/* Header Section */}
            <section className="flex items-center gap-6">
                <Link href="/admin/miembros">
                    <Button variant="outline" size="icon" className="h-14 w-14 rounded-2xl border-slate-200 bg-white shadow-sm hover:bg-sky-50 hover:border-sky-200 transition-all">
                        <ArrowLeft className="w-6 h-6 text-slate-400" />
                    </Button>
                </Link>
                <div className="space-y-1">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-50 rounded-full border border-sky-100">
                        <Zap className="w-3 h-3 text-sky-600" />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-sky-600">Registro Federal de Ministros</span>
                    </div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tighter italic">Nuevo <span className="text-sky-600">Legajo Federal</span></h1>
                </div>
            </section>

            <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-10">
                {/* Form Body */}
                <div className="lg:col-span-8 space-y-10">
                    {/* Information Section */}
                    <div className="bg-white rounded-[3.5rem] border border-slate-200 p-12 shadow-sm space-y-10 relative overflow-hidden group">
                        {/* Decorative Sun Watermark */}
                        <div className="absolute -top-10 -right-10 opacity-[0.02] rotate-12 group-hover:rotate-0 transition-transform duration-1000">
                            <Database className="w-40 h-40" />
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-2xl font-black text-slate-900 flex items-center gap-4 italic tracking-tight">
                                <UserPlus className="text-sky-600 w-7 h-7" />
                                Datos del Pastor
                            </h2>
                            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest pl-11">Información Identificatoria Personal</p>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-8 pl-11">
                            <div className="space-y-3 sm:col-span-2">
                                <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] ml-1">Nombre y Apellido Completo</label>
                                <Input required placeholder="Juan Carlos Pérez" className="bg-slate-50/30 h-14 rounded-2xl border-slate-100 focus:bg-white transition-all font-medium" />
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] ml-1">DNI / Documento Federal</label>
                                <Input required placeholder="20.123.456" className="bg-slate-50/30 h-14 rounded-2xl border-slate-100 focus:bg-white transition-all font-medium" />
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] ml-1">Fecha de Nacimiento</label>
                                <Input required type="date" className="bg-slate-50/30 h-14 rounded-2xl border-slate-100 focus:bg-white transition-all font-medium" />
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] ml-1">Celular / WhatsApp</label>
                                <Input required placeholder="+54 9 11 ..." className="bg-slate-50/30 h-14 rounded-2xl border-slate-100 focus:bg-white transition-all font-medium" />
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] ml-1">Correo Electrónico Institucional</label>
                                <Input required type="email" placeholder="pastor@fipa.com" className="bg-slate-50/30 h-14 rounded-2xl border-slate-100 focus:bg-white transition-all font-medium" />
                            </div>
                        </div>
                    </div>

                    {/* Church Section */}
                    <div className="bg-white rounded-[3.5rem] border border-slate-200 p-12 shadow-sm space-y-10 relative overflow-hidden group">
                        <div className="space-y-2">
                            <h2 className="text-2xl font-black text-slate-900 flex items-center gap-4 italic tracking-tight">
                                <Church className="text-sky-600 w-7 h-7" />
                                Asignación Ministerial
                            </h2>
                            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest pl-11">Congregación y Registro de Culto</p>
                        </div>

                        <div className="grid gap-8 pl-11">
                            <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] ml-1">Nombre de la Institución / Iglesia</label>
                                <Input required placeholder="Centro Cristiano Esperanza" className="bg-slate-50/30 h-14 rounded-2xl border-slate-100 focus:bg-white transition-all font-medium" />
                            </div>
                            <div className="grid sm:grid-cols-2 gap-8">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] ml-1">Fichero de Culto (R.N.C.)</label>
                                    <Input placeholder="F.C. 55.123" className="bg-slate-50/30 h-14 rounded-2xl border-slate-100 focus:bg-white transition-all font-medium" />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] ml-1">Localidad de la Sede</label>
                                    <Input required placeholder="Córdoba Capital" className="bg-slate-50/30 h-14 rounded-2xl border-slate-100 focus:bg-white transition-all font-medium" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar Sticky Actions */}
                <aside className="lg:col-span-4 space-y-8">
                    <div className="bg-sky-950 rounded-[3.5rem] p-10 text-white space-y-10 shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-sky-400/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:scale-125 transition-transform duration-1000"></div>

                        <div className="relative z-10 space-y-8">
                            <div className="space-y-4">
                                <h3 className="font-black italic flex items-center gap-3 text-lg">
                                    <Target className="w-5 h-5 text-sky-400" />
                                    Categoría Federal
                                </h3>
                                <div className="grid gap-4">
                                    {['Socio Activo', 'Socio Adherente'].map(type => (
                                        <label key={type} className="flex items-center gap-4 p-5 rounded-[1.5rem] bg-white/5 border border-white/10 cursor-pointer hover:bg-white/10 transition-all group-item">
                                            <input type="radio" name="type" className="accent-sky-400 w-5 h-5" defaultChecked={type === 'Socio Activo'} />
                                            <span className="text-[11px] font-black uppercase tracking-widest">{type}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h3 className="font-black italic flex items-center gap-3 text-lg">
                                    <Calendar className="w-5 h-5 text-sky-400" />
                                    Vigencia Inicial
                                </h3>
                                <Input type="date" className="bg-white/5 border-white/10 h-14 rounded-2xl text-white font-bold px-6 focus:ring-sky-400" defaultValue={new Date().toISOString().split('T')[0]} />
                            </div>

                            <Button type="submit" disabled={loading} className="w-full h-16 bg-white text-sky-950 hover:bg-sky-400 font-black rounded-3xl shadow-xl transition-all border-b-4 border-slate-200 text-[11px] uppercase tracking-[0.2em] active:scale-95">
                                {loading ? "Procesando Sistema..." : "Generar Alta Federal"}
                                <ShieldCheck className="ml-3 w-5 h-5" />
                            </Button>
                        </div>
                    </div>

                    <div className="p-10 rounded-[3rem] bg-amber-50 border border-amber-100 flex items-start gap-4">
                        <ShieldAlert className="w-6 h-6 text-amber-600 mt-1 shrink-0" />
                        <p className="text-xs text-amber-900 leading-relaxed font-bold italic">
                            "Al confirmar el alta, el sistema generará automáticamente la credencial digital provisoria y enviará las instrucciones de acceso al correo institucional."
                        </p>
                    </div>
                </aside>
            </form>
        </div>
    );
}

function cn(...inputs: any[]) {
    return inputs.filter(Boolean).join(' ');
}
