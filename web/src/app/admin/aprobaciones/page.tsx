"use client";

import {
    UserCheck,
    Clock,
    ShieldCheck,
    ArrowRight,
    Search,
    Filter,
    AlertCircle,
    RotateCcw,
    Zap,
    Files,
    BarChart3,
    Database
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { useApp } from "@/context/AppContext";

export default function AprobacionesPage() {
    const { members } = useApp();

    // Show only members with something to review (uploaded, verified, or pending with some progress)
    // In this demo, if they have uploads > 0, they are in the review queue.
    const pendingValidations = members.filter(m => m.uploads > 0);

    return (
        <div className="max-w-7xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            {/* Header Section */}
            <section className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div className="space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-50 rounded-full border border-amber-100">
                        <Zap className="w-3.5 h-3.5 text-amber-600" />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-600">Cola de Inspección Federal</span>
                    </div>
                    <div className="space-y-1">
                        <h1 className="text-4xl font-black text-slate-900 tracking-tighter italic">Revisión de <span className="text-sky-600">Validaciones</span></h1>
                        <p className="text-slate-500 font-medium max-w-2xl leading-relaxed">
                            Supervise el ingreso de nuevos ministros verificando la autenticidad de sus documentos federados.
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <Button
                        variant="ghost"
                        size="sm"
                        className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-sky-600"
                        onClick={() => {
                            localStorage.removeItem('fipa_demo_data');
                            window.location.reload();
                        }}
                    >
                        <RotateCcw className="w-3 h-3 mr-2" />
                        Reiniciar Demo
                    </Button>
                    <div className="px-5 py-2.5 bg-slate-900 text-white rounded-2xl flex items-center gap-3 shadow-xl border-b-4 border-slate-700">
                        <div className="w-2 h-2 rounded-full bg-sky-400 animate-pulse"></div>
                        <span className="text-[10px] font-black uppercase tracking-widest">{pendingValidations.length} Pendientes</span>
                    </div>
                </div>
            </section>

            {/* Main Content Area */}
            <div className="grid lg:grid-cols-12 gap-10">
                {/* Stats Sidebar */}
                <aside className="lg:col-span-3 space-y-6">
                    <div className="bg-white p-8 rounded-[3rem] border border-slate-200 shadow-sm space-y-6">
                        <div className="space-y-1">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Resumen de Cola</p>
                            <h3 className="text-xl font-black text-slate-900 leading-none">Estado Crítico</h3>
                        </div>
                        <div className="space-y-4">
                            <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-100 flex items-center justify-between">
                                <span className="text-xs font-bold text-amber-700">Por Revisar</span>
                                <span className="text-lg font-black text-amber-900">{pendingValidations.length}</span>
                            </div>
                            <div className="p-4 rounded-2xl bg-sky-50/50 border border-sky-100 flex items-center justify-between">
                                <span className="text-xs font-bold text-sky-700">Completados</span>
                                <span className="text-lg font-black text-sky-900">{members.length - pendingValidations.length}</span>
                            </div>
                        </div>
                        <div className="pt-4 border-t border-slate-50">
                            <p className="text-[9px] text-slate-400 leading-relaxed font-bold italic uppercase tracking-tighter">
                                "Asigne prioridad a los legajos con mas del 80% de carga completada."
                            </p>
                        </div>
                    </div>
                </aside>

                {/* Main List */}
                <div className="lg:col-span-9 space-y-6 text-center">
                    {pendingValidations.length > 0 ? (
                        <div className="bg-white rounded-[3rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col">
                            <div className="p-8 border-b border-slate-50 flex items-center justify-between bg-slate-50/20">
                                <h2 className="text-lg font-black text-slate-900 flex items-center gap-3 italic">
                                    <BarChart3 className="w-5 h-5 text-sky-600" />
                                    Bandeja de Entrada Federal
                                </h2>
                            </div>

                            <div className="divide-y divide-slate-50">
                                {pendingValidations.map((item) => (
                                    <div key={item.id} className="group p-8 hover:bg-slate-50/30 transition-all duration-300 flex flex-col md:flex-row md:items-center gap-8 text-left">
                                        <div className="flex-1 space-y-5">
                                            <div className="flex items-center gap-5">
                                                <div className="w-14 h-14 rounded-[1.25rem] bg-white border border-slate-200 shadow-sm flex items-center justify-center font-black text-sky-600 text-sm uppercase group-hover:scale-110 transition-transform">
                                                    {item.name.split(' ').map(n => n[0]).join('')}
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-2">
                                                        <h3 className="font-black text-slate-900 text-xl group-hover:text-sky-600 transition-colors tracking-tight">{item.name}</h3>
                                                        <span className="text-[8px] font-black uppercase text-sky-400 bg-sky-50 px-2 py-0.5 rounded-full tracking-widest">Legajo #{item.id.substring(1)}</span>
                                                    </div>
                                                    <p className="text-xs text-slate-500 font-bold tracking-tight mt-0.5 italic">{item.church}</p>
                                                </div>
                                            </div>

                                            <div className="flex flex-wrap items-center gap-8">
                                                <div className="space-y-2 flex-1 max-w-[200px]">
                                                    <div className="flex justify-between items-center text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                                        <span>Progreso de Carga</span>
                                                        <span className="text-sky-600">{Math.round((item.uploads / item.total) * 100)}%</span>
                                                    </div>
                                                    <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden p-0.5">
                                                        <div
                                                            className="h-full bg-sky-600 rounded-full transition-all duration-1000 flex items-center justify-end px-1"
                                                            style={{ width: `${(item.uploads / item.total) * 100}%` }}
                                                        >
                                                            <div className="w-1 h-1 bg-white/50 rounded-full"></div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="h-10 w-px bg-slate-100 hidden md:block"></div>
                                                <div className="space-y-1">
                                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Inspector Asignado</p>
                                                    <span className="text-xs font-black text-slate-900 group-hover:text-sky-600 transition-colors">Sistema Central</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <Link href={`/admin/aprobaciones/${item.id}`} className="w-full md:w-auto">
                                                <Button className="w-full md:w-auto rounded-[1.25rem] bg-slate-950 hover:bg-slate-900 text-white font-black h-14 px-8 shadow-xl shadow-slate-950/20 text-[11px] uppercase tracking-[0.2em] group transition-all active:scale-95 border-b-4 border-slate-700">
                                                    Inspeccionar Legajo
                                                    <ArrowRight className="ml-3 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                                </Button>
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="bg-white rounded-[4rem] border border-slate-200 shadow-sm p-32 space-y-6 text-center">
                            <div className="w-32 h-32 bg-sky-50 text-sky-400 rounded-full flex items-center justify-center mx-auto shadow-inner relative overflow-hidden group">
                                <ShieldCheck className="w-16 h-16 relative z-10 transition-transform group-hover:scale-125 duration-700" />
                                <div className="absolute inset-0 bg-sky-100/50 scale-0 group-hover:scale-100 transition-transform duration-700 rounded-full"></div>
                            </div>
                            <div className="space-y-2">
                                <h3 className="font-black text-slate-900 text-3xl italic tracking-tighter">¡Cola al Día!</h3>
                                <p className="text-slate-500 font-medium max-w-sm mx-auto leading-relaxed">
                                    Todos los documentos federados han sido procesados. El sistema notificará automáticamente cuando ingresen nuevos legajos.
                                </p>
                            </div>
                            <Link href="/admin">
                                <Button variant="outline" className="h-14 rounded-2xl border-slate-200 font-black text-[11px] uppercase tracking-widest px-10 hover:bg-sky-50 transition-all mt-6">
                                    <Database className="w-4 h-4 mr-3" />
                                    Ver Panel General
                                </Button>
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

function cn(...inputs: any[]) {
    return inputs.filter(Boolean).join(' ');
}
