"use client";

import {
    Users,
    UserPlus,
    MessageSquare,
    ChevronRight,
    ArrowUpRight,
    Clock,
    ShieldCheck,
    BarChart3,
    FileText,
    Database,
    Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useApp } from "@/context/AppContext";

export default function AdminDashboard() {
    const { members } = useApp();
    const pendingCount = members.filter(m => m.status === 'Pendiente').length;
    const activeCount = members.filter(m => m.status === 'Activo').length;

    return (
        <div className="space-y-10 animate-in fade-in duration-1000 max-w-7xl mx-auto">
            {/* National Admin Banner */}
            <section className="relative overflow-hidden rounded-[4rem] bg-white p-10 md:p-14 text-slate-900 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.05)] border border-slate-100 animate-in zoom-in-95 duration-700">
                {/* Sol de Mayo Pattern Background */}
                <div className="absolute -right-20 -top-20 opacity-[0.03] pointer-events-none">
                    <Database className="w-[400px] h-[400px] rotate-12" />
                </div>
                <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-sky-400 via-sky-200 to-sky-400 opacity-30"></div>

                <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
                    <div className="space-y-4">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-sky-50 rounded-full border border-sky-100">
                            <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-sky-700">Estado de Red Federal: Activa</span>
                        </div>
                        <div className="space-y-1">
                            <h1 className="text-4xl md:text-5xl font-black tracking-tighter italic text-slate-900">Consola de <span className="text-sky-600">Administración</span></h1>
                            <p className="text-slate-500 font-bold text-sm md:text-base max-w-lg leading-relaxed mt-2 flex items-center gap-2 font-sans">
                                <Database className="w-5 h-5 text-sky-400" />
                                Sistema Central de Legajos FIPA v2.0
                            </p>
                        </div>
                    </div>

                    <Link href="/admin/aprobaciones">
                        <Button className="rounded-2xl bg-sky-600 text-white hover:bg-sky-500 shadow-xl shadow-sky-900/20 font-black px-10 py-7 h-auto text-base group border-b-4 border-sky-800 transition-all active:scale-95 active:border-b-0 active:translate-y-1">
                            <Zap className="mr-3 w-5 h-5 text-sky-200" />
                            {pendingCount} Pendientes
                            <ArrowUpRight className="ml-3 w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </Button>
                    </Link>
                </div>
            </section>

            {/* Premium Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Padrones Totales', value: activeCount + pendingCount, sub: 'Miembros registrados', icon: Users, color: 'text-sky-600', bg: 'bg-sky-50' },
                    { label: 'En Espera', value: pendingCount, sub: 'Requieren validación', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
                    { label: 'Activos Hoy', value: activeCount, sub: 'Legajos vigentes', icon: ShieldCheck, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                    { label: 'Consultas Web', value: '24', sub: 'Mensajes sin leer', icon: MessageSquare, color: 'text-rose-600', bg: 'bg-rose-50' },
                ].map((stat, i) => (
                    <div key={i} className="bg-white p-7 rounded-[2.5rem] border border-slate-100 shadow-[0_15px_30px_-10px_rgba(0,0,0,0.03)] flex flex-col gap-6 group hover:border-sky-200 hover:shadow-xl hover:shadow-sky-900/5 transition-all duration-500">
                        <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-all group-hover:scale-110 group-hover:rotate-3", stat.bg, stat.color)}>
                            <stat.icon className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{stat.label}</p>
                            <h3 className="text-3xl font-black text-slate-900 leading-none mt-2 italic tracking-tighter">{stat.value}</h3>
                            <div className="flex items-center gap-1.5 mt-2">
                                <div className={cn("w-1 h-1 rounded-full", stat.color.replace('text', 'bg'))}></div>
                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{stat.sub}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Main Workspace */}
            <div className="grid lg:grid-cols-12 gap-10">
                {/* Visual Data & Main Queue */}
                <div className="lg:col-span-8 space-y-10">
                    <div className="bg-white/90 backdrop-blur-md rounded-[3rem] border border-slate-200 shadow-sm overflow-hidden">
                        <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                            <h2 className="text-xl font-black text-slate-900 flex items-center gap-3 italic">
                                <BarChart3 className="w-6 h-6 text-sky-600" />
                                Validaciones Recientes
                            </h2>
                            <Link href="/admin/aprobaciones">
                                <Button variant="ghost" size="sm" className="font-black text-[10px] uppercase tracking-widest text-sky-600">Ver Cola Completa</Button>
                            </Link>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="bg-slate-50/30 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100">
                                        <th className="px-8 py-5">Pastor / Iglesia</th>
                                        <th className="px-8 py-5">Fecha</th>
                                        <th className="px-8 py-5">Estado Global</th>
                                        <th className="px-8 py-5"></th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm divide-y divide-slate-50">
                                    {members.filter(m => m.status === 'Pendiente').slice(0, 4).map((m, i) => (
                                        <tr key={i} className="group hover:bg-slate-50/50 transition-colors">
                                            <td className="px-8 py-6">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center font-black text-primary text-xs">
                                                        {m.name.split(' ').map(n => n[0]).join('')}
                                                    </div>
                                                    <div>
                                                        <div className="font-black text-slate-900 group-hover:text-sky-600 transition-colors">{m.name}</div>
                                                        <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">{m.church}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6 text-slate-500 font-bold text-xs uppercase tracking-tight">Recurrente</td>
                                            <td className="px-8 py-6">
                                                <span className="px-4 py-1.5 rounded-full bg-amber-50 text-amber-600 text-[9px] font-black uppercase tracking-widest border border-amber-100">
                                                    {m.status}
                                                </span>
                                            </td>
                                            <td className="px-8 py-6 text-right">
                                                <Link href={`/admin/aprobaciones/${m.id}`}>
                                                    <Button variant="ghost" size="icon" className="h-10 w-10 text-slate-300 hover:bg-sky-50 hover:text-sky-600 rounded-xl">
                                                        <ChevronRight className="w-5 h-5" />
                                                    </Button>
                                                </Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Vertical Actions */}
                <div className="lg:col-span-4 space-y-8">
                    {/* Manual Action Card */}
                    <div className="bg-white/90 backdrop-blur-md p-10 rounded-[3.5rem] border border-slate-200 shadow-sm space-y-6 flex flex-col items-center text-center group transition-all hover:border-sky-100">
                        <div className="w-16 h-16 rounded-[1.5rem] bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-sky-50 group-hover:text-sky-600 transition-all duration-500 group-hover:rotate-6">
                            <UserPlus className="w-8 h-8" />
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-xl font-black text-slate-900 tracking-tight italic">Alta Manual</h3>
                            <p className="text-xs text-slate-500 leading-relaxed font-medium">
                                Registre un nuevo miembro federado de forma directa sin solicitud web.
                            </p>
                        </div>
                        <Link href="/admin/miembros/nuevo" className="w-full">
                            <Button variant="outline" className="w-full h-12 rounded-2xl border-slate-200 font-black text-[10px] uppercase tracking-widest hover:bg-sky-50 hover:border-sky-200 transition-all">
                                Nuevo Registro
                            </Button>
                        </Link>
                    </div>

                    {/* Report Export Widget */}
                    <div className="p-10 rounded-[3.5rem] bg-[#0F172A] text-white space-y-6 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-10 transition-transform group-hover:scale-110">
                            <FileText className="w-24 h-24" />
                        </div>
                        <div className="relative z-10 space-y-4">
                            <h3 className="text-xl font-black italic tracking-tighter">Exportación</h3>
                            <p className="text-slate-400 text-[11px] font-medium leading-relaxed">
                                Descargue el padrón consolidado de FIPA en formato internacional para auditoría.
                            </p>
                            <Button className="w-full bg-white text-slate-950 font-black text-[10px] uppercase tracking-widest rounded-2xl h-12 hover:bg-sky-400 transition-colors">
                                Generar Padrones
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function cn(...inputs: any[]) {
    return inputs.filter(Boolean).join(' ');
}
