"use client";

import { useApp } from "@/context/AppContext";
import { NuevoCobroModal } from "./nuevo-cobro-modal";
import {
    BarChart3,
    TrendingUp,
    AlertCircle,
    CheckCircle2,
    Search,
    Download,
    DollarSign,
    Calendar,
    ArrowUpRight,
    ChevronRight,
    ShieldCheck,
    Zap,
    CreditCard,
    ArrowDownRight,
    Database
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export default function ContabilidadPage() {
    const { transactions } = useApp();

    // Calculate dynamic stats
    const totalRecaudado = transactions.reduce((acc, curr) => acc + curr.amount, 0);
    const verifiedTransactions = transactions.filter(t => t.status === 'Verificado').length;

    const stats = [
        { label: 'Recaudación Mes', value: `$${totalRecaudado.toLocaleString('es-AR')}`, trend: '+12%', sub: 'Aportes Totales', color: 'text-emerald-500', bg: 'bg-emerald-50' },
        { label: 'Movimientos', value: verifiedTransactions.toString(), trend: '+5', sub: 'Registros auditados', color: 'text-amber-500', bg: 'bg-amber-50' },
        { label: 'Fondo Federal', value: '$1.4M', trend: 'Anual', sub: 'Activos Liquidos', color: 'text-sky-500', bg: 'bg-sky-50' },
    ];

    return (
        <div className="max-w-7xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            {/* Header Section */}
            <section className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div className="space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 rounded-full border border-emerald-100">
                        <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-600">Tesorería Central Federal</span>
                    </div>
                    <div className="space-y-1">
                        <h1 className="text-4xl font-black text-slate-900 tracking-tighter italic">Gestión de <span className="text-sky-600">Finanzas</span></h1>
                        <p className="text-slate-500 font-medium max-w-2xl leading-relaxed">
                            Registro oficial de aportes federados y control de mantenimiento institucional para toda la federación.
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <Button variant="outline" className="rounded-2xl border-slate-200 bg-white h-12 px-6 font-black text-[10px] uppercase tracking-widest hover:bg-sky-50 transition-all text-slate-600">
                        <Download className="w-4 h-4 mr-2" />
                        Reporte Contable
                    </Button>
                    <NuevoCobroModal />
                </div>
            </section>

            {/* Financial Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-white p-8 rounded-[3rem] border border-slate-200 shadow-sm flex flex-col gap-6 group hover:border-sky-100 transition-all relative overflow-hidden">
                        <div className="flex justify-between items-start relative z-10">
                            <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-sm", stat.bg, stat.color)}>
                                <BarChart3 className="w-7 h-7" />
                            </div>
                            <span className={cn(
                                "text-[10px] font-black px-3 py-1 rounded-full border",
                                i === 1 ? 'bg-amber-50 text-amber-600 border-amber-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'
                            )}>
                                {stat.trend}
                            </span>
                        </div>
                        <div className="relative z-10">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
                            <h3 className="text-3xl font-black text-slate-900 mt-1 italic tracking-tighter">{stat.value}</h3>
                            <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase tracking-tighter">{stat.sub}</p>
                        </div>
                        {/* Subtle Background Pattern for Cards */}
                        <div className="absolute -bottom-6 -right-6 opacity-[0.03] rotate-12 group-hover:rotate-0 transition-transform duration-700">
                            <Database className="w-32 h-32" />
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid lg:grid-cols-12 gap-10">
                {/* Movements Log */}
                <div className="lg:col-span-8 space-y-6">
                    <div className="bg-white rounded-[3rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[500px]">
                        <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/20">
                            <h2 className="text-xl font-black text-slate-900 flex items-center gap-3 italic">
                                <CreditCard className="w-6 h-6 text-sky-600" />
                                Movimientos Recientes
                            </h2>
                            <div className="relative w-72 hidden sm:block">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                                <Input placeholder="Filtrar por pastor o ID..." className="pl-11 h-12 rounded-2xl border-slate-100 bg-slate-50/50 text-xs font-bold" />
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="bg-slate-50/30 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100">
                                        <th className="px-10 py-6">Afiliado / Identificador</th>
                                        <th className="px-10 py-6">Concepto Detallado</th>
                                        <th className="px-10 py-6">Monto Federal</th>
                                        <th className="px-10 py-6 text-center">Estado Auditoría</th>
                                        <th className="px-10 py-6"></th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm divide-y divide-slate-50">
                                    {transactions.map((tr) => (
                                        <tr key={tr.id} className="group hover:bg-slate-50/50 transition-colors">
                                            <td className="px-10 py-6">
                                                <div className="font-black text-slate-900 tracking-tight group-hover:text-sky-600 transition-colors italic">{tr.memberName}</div>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <span className="text-[9px] text-slate-400 font-black uppercase tracking-widest">{tr.id}</span>
                                                    <span className="text-[9px] text-slate-300">•</span>
                                                    <span className="text-[9px] text-slate-400 font-bold uppercase">{tr.date}</span>
                                                </div>
                                            </td>
                                            <td className="px-10 py-6 text-slate-500 font-medium text-xs font-bold italic">{tr.concept}</td>
                                            <td className="px-10 py-6 font-black text-slate-900 text-lg tracking-tighter">${tr.amount.toLocaleString('es-AR')}</td>
                                            <td className="px-10 py-6 text-center">
                                                <span className={cn(
                                                    "inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border transition-all",
                                                    tr.status === 'Verificado' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-amber-50 text-amber-600 border-amber-100'
                                                )}>
                                                    <div className={cn("w-1.5 h-1.5 rounded-full", tr.status === 'Verificado' ? 'bg-emerald-500' : 'bg-amber-500 animate-pulse')}></div>
                                                    {tr.status}
                                                </span>
                                            </td>
                                            <td className="px-10 py-6 text-right">
                                                <Button variant="ghost" size="icon" className="h-10 w-10 text-slate-300 hover:text-sky-600 hover:bg-sky-50 rounded-xl transition-all">
                                                    <ChevronRight className="w-5 h-5" />
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination / Footer */}
                        <div className="p-8 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between mt-auto">
                            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Listado de transacciones auditadas</p>
                            <Button variant="outline" size="sm" className="h-10 rounded-xl bg-white border-slate-200 font-black text-[10px] uppercase tracking-widest px-6 hover:bg-sky-50 transition-all">
                                Cargar más registros
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Sidebar Widgets */}
                <div className="lg:col-span-4 space-y-8">
                    {/* Projection Card */}
                    <div className="bg-sky-950 p-10 rounded-[3.5rem] text-white space-y-6 shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-32 h-32 bg-sky-400/10 rounded-full blur-3xl -ml-16 -mt-16 group-hover:scale-125 transition-transform duration-1000"></div>
                        <div className="relative z-10 space-y-4">
                            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-sky-400 border border-white/10 group-hover:rotate-12 transition-transform">
                                <TrendingUp className="w-7 h-7" />
                            </div>
                            <div className="space-y-1">
                                <h3 className="font-black text-2xl tracking-tighter italic">Proyección Federal</h3>
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-sky-400">Trimestre Feb-Abr</p>
                            </div>
                            <p className="text-xs text-sky-100/60 leading-relaxed font-medium">
                                Basado en el padrón activo de <span className="text-white font-black text-sm italic">840 miembros</span>, se estima una recaudación operativa de $3.2M para el próximo ejercicio.
                            </p>
                            <div className="pt-4">
                                <Button className="w-full bg-white text-sky-950 hover:bg-sky-400 font-black rounded-2xl h-14 shadow-lg text-[10px] uppercase tracking-widest transition-colors border-b-4 border-slate-200">
                                    Ver Análisis Predictivo
                                    <ArrowUpRight className="ml-3 w-4 h-4" />
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Quick Audit Action */}
                    <div className="p-10 rounded-[3.5rem] border border-slate-200 bg-white shadow-sm flex flex-col items-center justify-center text-center space-y-6 group hover:border-sky-100 transition-all">
                        <div className="w-16 h-16 rounded-[1.5rem] bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-all duration-500">
                            <Calendar className="w-8 h-8" />
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-xl font-black text-slate-900 tracking-tighter italic">Arqueo Mensual</h3>
                            <p className="text-[11px] text-slate-500 font-medium px-4 leading-relaxed">
                                Ejecute el cierre de caja oficial para la declaración de tesorería mensual.
                            </p>
                        </div>
                        <Button variant="outline" className="w-full h-12 rounded-2xl border-slate-200 font-black text-[10px] uppercase tracking-widest hover:bg-emerald-50 hover:border-emerald-200 transition-all">
                            Ejecutar Auditoría
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
