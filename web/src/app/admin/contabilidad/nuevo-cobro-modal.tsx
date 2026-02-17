"use client";

import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DollarSign, CheckCircle2, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function NuevoCobroModal() {
    const { members, addTransaction } = useApp();
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        memberId: "",
        amount: "",
        concept: "",
        method: "Efectivo"
    });

    const activeMembers = members.filter(m => m.status === 'Activo' || m.status === 'Pendiente');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        const member = members.find(m => m.id === formData.memberId);
        if (!member) {
            setLoading(false);
            return;
        }

        addTransaction({
            memberId: member.id,
            memberName: member.name,
            amount: Number(formData.amount),
            concept: formData.concept,
            method: formData.method as any,
        });

        const confirmed = window.confirm(`Pago registrado para ${member.name}. ¿Desea imprimir comprobante?`);
        if (confirmed) {
            console.log("Printing receipt...");
        }

        setLoading(false);
        setOpen(false);
        setFormData({ memberId: "", amount: "", concept: "", method: "Efectivo" });
    };

    return (
        <>
            <Button
                onClick={() => setOpen(true)}
                className="rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-black px-8 h-12 shadow-xl shadow-slate-900/20 text-xs uppercase tracking-widest group border-b-4 border-slate-700"
            >
                <DollarSign className="w-4 h-4 mr-2 group-hover:text-emerald-400 transition-colors" />
                Cobro Manual
            </Button>

            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <div
                        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
                        onClick={() => setOpen(false)}
                    />

                    {/* Modal Content */}
                    <div className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                        {/* Header */}
                        <div className="bg-slate-900 p-8 relative overflow-hidden">
                            <div className="absolute inset-0 bg-celeste-gradient opacity-10"></div>
                            <button
                                onClick={() => setOpen(false)}
                                className="absolute top-4 right-4 p-2 text-white/50 hover:text-white transition-colors"
                            >
                                <X className="w-6 h-6" />
                            </button>
                            <div className="relative z-10">
                                <h2 className="text-2xl font-black text-white italic tracking-tighter uppercase mb-2">
                                    Registrar <span className="text-emerald-400">Cobro</span>
                                </h2>
                                <p className="text-slate-400 text-xs font-medium">Ingrese los detalles del pago recibido.</p>
                            </div>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="p-8 space-y-6 bg-slate-50">
                            <div className="space-y-2">
                                <label htmlFor="member" className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Afiliado</label>
                                <select
                                    id="member"
                                    value={formData.memberId}
                                    onChange={(e) => setFormData({ ...formData, memberId: e.target.value })}
                                    required
                                    className="w-full h-12 rounded-xl bg-white border border-slate-200 font-medium text-slate-700 focus:ring-2 focus:ring-sky-500 focus:outline-none px-4"
                                >
                                    <option value="" disabled>Seleccionar Pastor...</option>
                                    {activeMembers.map(m => (
                                        <option key={m.id} value={m.id}>
                                            {m.name} ({m.id})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label htmlFor="amount" className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Monto ($)</label>
                                    <div className="relative">
                                        <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                        <Input
                                            id="amount"
                                            type="number"
                                            placeholder="0.00"
                                            className="pl-9 h-12 rounded-xl bg-white border-slate-200 font-bold text-slate-700 focus:ring-emerald-500"
                                            value={formData.amount}
                                            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="method" className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Método</label>
                                    <select
                                        id="method"
                                        value={formData.method}
                                        onChange={(e) => setFormData({ ...formData, method: e.target.value })}
                                        className="w-full h-12 rounded-xl bg-white border border-slate-200 font-medium text-slate-700 focus:ring-2 focus:ring-sky-500 focus:outline-none px-4"
                                    >
                                        <option value="Efectivo">Efectivo payment</option>
                                        <option value="Transferencia">Transferencia</option>
                                        <option value="Depósito">Depósito</option>
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="concept" className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Concepto</label>
                                <Input
                                    id="concept"
                                    placeholder="Ej: Cuota Enero 2026"
                                    className="h-12 rounded-xl bg-white border-slate-200 font-medium text-slate-700 focus:ring-sky-500"
                                    value={formData.concept}
                                    onChange={(e) => setFormData({ ...formData, concept: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="pt-4">
                                <Button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full h-14 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black uppercase tracking-widest text-xs shadow-lg shadow-emerald-500/20 active:scale-95 transition-all"
                                >
                                    {loading ? (
                                        <span className="animate-pulse">Procesando...</span>
                                    ) : (
                                        <>
                                            Confirmar Cobro
                                            <CheckCircle2 className="ml-2 w-4 h-4" />
                                        </>
                                    )}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
