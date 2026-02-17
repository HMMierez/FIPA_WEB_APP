"use client";

import { useState } from "react";
import {
    Users,
    Search,
    Plus,
    Download,
    Filter,
    MoreVertical,
    Edit2,
    CheckCircle,
    Trash2,
    ChevronRight,
    ShieldCheck,
    Calendar,
    ArrowUpRight,
    ExternalLink,
    Database
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { useApp } from "@/context/AppContext";

export default function MiembrosAdminPage() {
    const { members } = useApp();
    const [searchTerm, setSearchTerm] = useState("");

    const filtered = members.filter(m =>
        m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.church.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.dni.includes(searchTerm)
    );

    return (
        <div className="max-w-7xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            {/* Header Section */}
            <section className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div className="space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-50 rounded-full border border-sky-100">
                        <Users className="w-3.5 h-3.5 text-sky-600" />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-sky-600">Padrón Federal de Ministros</span>
                    </div>
                    <div className="space-y-1">
                        <h1 className="text-4xl font-black text-slate-900 tracking-tighter italic">Gestión de <span className="text-sky-600">Afiliados</span></h1>
                        <p className="text-slate-500 font-medium max-w-xl leading-relaxed">
                            Base de datos centralizada de pastores con legajo federal vigente en la República Argentina.
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <Button variant="outline" className="rounded-2xl border-slate-200 bg-white h-12 px-6 font-black text-[10px] uppercase tracking-widest hover:bg-sky-50 transition-all text-slate-600">
                        <Download className="w-4 h-4 mr-2" />
                        Exportar Padrón
                    </Button>
                    <Link href="/admin/miembros/nuevo">
                        <Button className="rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-black px-8 h-12 shadow-xl shadow-slate-900/20 text-xs uppercase tracking-widest group border-b-4 border-slate-700">
                            <Plus className="w-4 h-4 mr-2" />
                            Nuevo Registro
                        </Button>
                    </Link>
                </div>
            </section>

            {/* Advanced Filters */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm shadow-slate-200/50">
                <div className="lg:col-span-3 relative text-slate-900">
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                    <Input
                        placeholder="Buscar por nombre, DNI o iglesia..."
                        className="pl-14 h-14 rounded-2xl border-slate-100 bg-slate-50/50 text-xs font-bold focus:bg-white transition-all focus:ring-sky-500"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <Button variant="outline" className="h-14 rounded-2xl border-slate-200 bg-white hover:bg-sky-50 transition-all font-black text-[10px] uppercase tracking-widest text-slate-400">
                    <Filter className="w-4 h-4 mr-3 text-sky-500" />
                    Filtros Avanzados
                </Button>
            </div>

            {/* Data Table */}
            <div className="bg-white rounded-[3rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[500px]">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100">
                                <th className="px-10 py-6">Afiliado / Ministerio</th>
                                <th className="px-10 py-6">Identificación</th>
                                <th className="px-10 py-6">Institución</th>
                                <th className="px-10 py-6">Estado Legal</th>
                                <th className="px-10 py-6">Vigencia</th>
                                <th className="px-10 py-6"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {filtered.map((m) => (
                                <tr key={m.id} className="group hover:bg-slate-50/30 transition-all duration-300">
                                    <td className="px-10 py-6">
                                        <div className="flex items-center gap-5">
                                            <div className="w-12 h-12 rounded-[1.25rem] bg-white border border-slate-200 shadow-sm flex items-center justify-center font-black text-sky-600 text-xs uppercase group-hover:scale-110 transition-transform">
                                                {m.name.split(' ').map(n => n[0]).join('')}
                                            </div>
                                            <div>
                                                <h3 className="font-black text-slate-900 group-hover:text-sky-600 transition-colors">{m.name}</h3>
                                                <p className="text-[9px] text-slate-400 font-black uppercase tracking-[0.1em] mt-1">ID: ARG-{m.id.substring(1)}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-10 py-6 text-sm text-slate-600 font-black italic tracking-tighter">
                                        DNI {m.dni}
                                    </td>
                                    <td className="px-10 py-6 max-w-xs">
                                        <p className="text-sm font-bold text-slate-800 line-clamp-1">{m.church}</p>
                                        <div className="flex items-center gap-2 mt-1 opacity-40 group-hover:opacity-100 transition-all">
                                            <Calendar className="w-3 h-3" />
                                            <span className="text-[9px] font-bold uppercase">Registrado 2024</span>
                                        </div>
                                    </td>
                                    <td className="px-10 py-6">
                                        <span className={cn(
                                            "inline-flex items-center gap-2 px-5 py-2 rounded-full text-[9px] font-black uppercase tracking-[0.15em] border transition-all",
                                            m.status === 'Activo' ? 'bg-emerald-50 text-emerald-600 border-emerald-100 shadow-sm shadow-emerald-900/5' :
                                                m.status === 'Pendiente' ? 'bg-amber-50 text-amber-600 border-amber-100 shadow-sm shadow-amber-900/5' :
                                                    'bg-slate-50 text-slate-500 border-slate-200'
                                        )}>
                                            <div className={cn("w-1.5 h-1.5 rounded-full",
                                                m.status === 'Activo' ? 'bg-emerald-500 animate-pulse' :
                                                    m.status === 'Pendiente' ? 'bg-amber-500' : 'bg-slate-400'
                                            )}></div>
                                            {m.status === 'Activo' ? 'VIGENTE' : m.status.toUpperCase()}
                                        </span>
                                    </td>
                                    <td className="px-10 py-6">
                                        <div className="flex flex-col">
                                            <span className="text-[11px] text-slate-900 font-black">Dic 2026</span>
                                            <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Renovación Anual</span>
                                        </div>
                                    </td>
                                    <td className="px-10 py-6 text-right">
                                        <div className="flex items-center justify-end gap-3 translate-x-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
                                            <Link href={`/admin/aprobaciones/${m.id}`}>
                                                <Button size="icon" className="h-10 w-10 rounded-xl bg-sky-50 text-sky-600 hover:bg-sky-600 hover:text-white transition-all shadow-sm border border-sky-100">
                                                    <ExternalLink className="w-4.5 h-4.5" />
                                                </Button>
                                            </Link>
                                            <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-50">
                                                <Trash2 className="w-4.5 h-4.5" />
                                            </Button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination / Footer */}
                <div className="p-10 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between mt-auto">
                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest flex items-center gap-3">
                        <Database className="w-4 h-4" />
                        Mostrando {filtered.length} de {members.length} registros federales
                    </p>
                    <div className="flex gap-4">
                        <Button variant="outline" size="sm" className="h-11 rounded-2xl bg-white border-slate-200 font-black text-[10px] uppercase tracking-widest px-6" disabled>
                            Anterior
                        </Button>
                        <Button variant="outline" size="sm" className="h-11 rounded-2xl bg-white border-slate-200 font-black text-[10px] uppercase tracking-widest px-6">
                            Siguiente
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function cn(...inputs: any[]) {
    return inputs.filter(Boolean).join(' ');
}
