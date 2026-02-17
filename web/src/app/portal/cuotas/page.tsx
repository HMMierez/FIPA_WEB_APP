"use client";

import { useApp } from "@/context/AppContext";
import {
    Receipt,
    Calendar,
    CheckCircle2,
    AlertCircle,
    Download,
    DollarSign,
    CreditCard,
    ArrowUpRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function CuotasPage() {
    const { transactions } = useApp();
    // Mock user P001 for demo purposes
    const currentUserId = "P001";
    const myTransactions = transactions.filter(t => t.memberId === currentUserId);

    const totalContributed = myTransactions.reduce((acc, curr) => acc + curr.amount, 0);
    const lastPayment = myTransactions.length > 0 ? myTransactions[0].date : "-";

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            {/* Header */}
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-50 rounded-full border border-sky-100">
                        <DollarSign className="w-3.5 h-3.5 text-sky-600" />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-sky-600">Tesorería Federal</span>
                    </div>
                    <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tighter italic">Estado de <span className="text-sky-600">Cuenta</span></h1>
                    <p className="text-slate-500 font-medium max-w-xl">
                        Historial de aportes mensuales y comprobantes de pago de su legajo federal.
                    </p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="hidden md:block text-right">
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Próximo Vencimiento</p>
                        <p className="text-lg font-black text-slate-900 italic">10 Mar 2026</p>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-sky-50 flex items-center justify-center text-sky-600 border border-sky-100">
                        <Calendar className="w-6 h-6" />
                    </div>
                </div>
            </header>

            {/* Status Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Balance Card */}
                <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white relative overflow-hidden shadow-xl col-span-1 lg:col-span-2 group">
                    <div className="absolute inset-0 bg-celeste-gradient opacity-10 group-hover:opacity-20 transition-opacity"></div>
                    <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/20 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>

                    <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                        <div className="space-y-4">
                            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-emerald-400 border border-white/10 shadow-lg">
                                <CheckCircle2 className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400 mb-1">Estado Actual</p>
                                <h2 className="text-4xl md:text-5xl font-black italic tracking-tighter">AL DÍA</h2>
                            </div>
                            <p className="text-slate-400 text-sm font-medium max-w-md">
                                Su legajo se encuentra regularizado. Gracias por su compromiso con el sostenimiento federal.
                            </p>
                        </div>
                        <div className="bg-white/5 p-6 rounded-[2rem] border border-white/10 backdrop-blur-sm min-w-[200px]">
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Aportes 2026</p>
                            <div className="text-3xl font-black tracking-tight">${totalContributed.toLocaleString('es-AR')}</div>
                            <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                                <span className="text-slate-400">Último pago</span>
                                <span className="font-bold text-white">{lastPayment}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Accountability Info */}
                <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm flex flex-col justify-between group hover:border-sky-100 transition-all">
                    <div className="space-y-4">
                        <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-500 border border-amber-100">
                            <AlertCircle className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-xl font-black text-slate-900 italic tracking-tight">Recordatorio</h3>
                            <p className="text-slate-500 text-sm font-medium mt-2 leading-relaxed">
                                Las cuotas federales vencen el día 10 de cada mes. Recuerde informar su pago para evitar moras.
                            </p>
                        </div>
                    </div>
                    <Button variant="outline" className="w-full mt-6 rounded-xl border-slate-200 font-black text-[10px] uppercase tracking-widest h-12 hover:bg-amber-50 hover:text-amber-600 hover:border-amber-200 transition-all">
                        Ver Medios de Pago
                    </Button>
                </div>
            </div>

            {/* Transactions List */}
            <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden min-h-[400px]">
                <div className="p-8 border-b border-slate-100 bg-slate-50/30 flex items-center justify-between">
                    <h3 className="text-xl font-black text-slate-900 flex items-center gap-3 italic">
                        <Receipt className="w-5 h-5 text-sky-600" />
                        Comprobantes Registrados
                    </h3>
                    <Button variant="ghost" size="sm" className="hidden sm:flex rounded-xl font-black text-[10px] uppercase tracking-widest text-slate-400 hover:text-sky-600">
                        Descargar Todo <Download className="ml-2 w-4 h-4" />
                    </Button>
                </div>

                {myTransactions.length > 0 ? (
                    <div className="divide-y divide-slate-100">
                        {myTransactions.map((tr) => (
                            <div key={tr.id} className="p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:bg-slate-50 transition-colors group">
                                <div className="flex items-center gap-6">
                                    <div className="w-14 h-14 rounded-2xl bg-sky-50 flex items-center justify-center text-sky-600 shrink-0 border border-sky-100 group-hover:scale-110 transition-transform">
                                        <CreditCard className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-black text-slate-900 italic tracking-tight">{tr.concept}</h4>
                                        <div className="flex items-center gap-3 mt-1">
                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-100 px-2 py-0.5 rounded-full">{tr.id}</span>
                                            <span className="text-xs font-bold text-slate-400">{tr.date}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-8 w-full md:w-auto justify-between md:justify-end">
                                    <div className="text-right">
                                        <p className="text-xl font-black text-slate-900 tracking-tighter">${tr.amount.toLocaleString('es-AR')}</p>
                                        <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 flex items-center justify-end gap-1">
                                            <CheckCircle2 className="w-3 h-3" /> Verificado
                                        </span>
                                    </div>
                                    <Button variant="outline" size="icon" className="h-10 w-10 shrink-0 rounded-xl border-slate-200 text-slate-400 hover:text-sky-600 hover:border-sky-200 hover:bg-sky-50 transition-all shadow-sm">
                                        <Download className="w-4 h-4" />
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="p-12 text-center text-slate-400">
                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Receipt className="w-8 h-8 opacity-20" />
                        </div>
                        <p className="font-medium">No se encontraron comprobantes registrados.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
