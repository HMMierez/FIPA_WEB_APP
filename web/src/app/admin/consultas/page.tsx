"use client";

import {
    MessageSquare,
    Search,
    Filter,
    Clock,
    User,
    ChevronRight,
    ArrowUpRight,
    Mail,
    Send,
    ShieldCheck,
    AlertCircle,
    Database,
    Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const mockMessages = [
    { id: 1, sender: "Pastor Juan Pérez", subject: "Consulta sobre renovación de credencial", date: "Hoy, 09:15", type: "Ministerial", priority: "Alta" },
    { id: 2, sender: "Iglesia Cristo Vive", subject: "Error en carga de documento legal", date: "Hoy, 11:30", type: "Técnica", priority: "Media" },
    { id: 3, sender: "Marta Quiroga", subject: "Solicitud de pases de ministerio", date: "Ayer", type: "Administrativa", priority: "Baja" },
    { id: 4, sender: "Lucas Ferreira", subject: "Duda sobre cuota de enero", date: "Ayer", type: "Contable", priority: "Media" },
];

export default function ConsultasAdminPage() {
    return (
        <div className="max-w-7xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            {/* Header Section */}
            <section className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div className="space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-50 rounded-full border border-sky-100">
                        <MessageSquare className="w-3.5 h-3.5 text-sky-600" />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-sky-600">Centro de Mensajería Federal</span>
                    </div>
                    <div className="space-y-1">
                        <h1 className="text-4xl font-black text-slate-900 tracking-tighter italic">Bandeja de <span className="text-sky-600">Consultas</span></h1>
                        <p className="text-slate-500 font-medium max-w-2xl leading-relaxed">
                            Gestione las comunicaciones entrantes de pastores y congregaciones de todo el país.
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="px-5 py-2.5 bg-slate-950 text-white rounded-2xl flex items-center gap-3 shadow-xl">
                        <Mail className="w-4 h-4 text-sky-400" />
                        <span className="text-[10px] font-black uppercase tracking-widest">{mockMessages.length} Mensajes Nuevos</span>
                    </div>
                </div>
            </section>

            {/* Workplace Content */}
            <div className="grid lg:grid-cols-12 gap-10">
                {/* Sidebar Filters */}
                <aside className="lg:col-span-3 space-y-6">
                    <div className="bg-white p-8 rounded-[3rem] border border-slate-200 shadow-sm space-y-6">
                        <div className="space-y-1">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Categorías</p>
                            <h3 className="text-xl font-black text-slate-900 leading-none">Filtro de Temas</h3>
                        </div>
                        <div className="space-y-2">
                            {['Todas', 'Ministeriales', 'Administrativas', 'Contables', 'Técnicas'].map((cat, i) => (
                                <button key={i} className={cn(
                                    "w-full text-left px-5 py-3 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all",
                                    i === 0 ? "bg-sky-600 text-white shadow-lg shadow-sky-900/20" : "text-slate-500 hover:bg-slate-50"
                                )}>
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="bg-slate-50 p-8 rounded-[3rem] border border-slate-200/50 space-y-4">
                        <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                            <Zap className="w-4 h-4 text-amber-500" />
                            Eficiencia Federal
                        </div>
                        <p className="text-[10px] text-slate-500 leading-relaxed font-bold italic">
                            "El tiempo promedio de respuesta institucional es de 14 horas."
                        </p>
                    </div>
                </aside>

                {/* Messages List */}
                <div className="lg:col-span-9 space-y-6">
                    <div className="bg-white rounded-[3rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[600px]">
                        <div className="p-8 border-b border-slate-50 flex items-center justify-between bg-slate-50/20">
                            <div className="relative w-80">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                                <Input placeholder="Buscar por remitente o asunto..." className="pl-11 h-12 rounded-2xl border-slate-100 bg-white shadow-inner font-bold text-xs" />
                            </div>
                            <Button variant="ghost" size="sm" className="h-10 px-6 rounded-xl font-black text-[9px] uppercase tracking-widest text-slate-400">Marcar todos como leídos</Button>
                        </div>

                        <div className="divide-y divide-slate-50">
                            {mockMessages.map((msg) => (
                                <div key={msg.id} className="group p-8 hover:bg-slate-50/30 transition-all duration-300 flex flex-col md:flex-row md:items-center gap-8 cursor-pointer relative overflow-hidden">
                                    <div className="flex-1 space-y-4 relative z-10">
                                        <div className="flex items-center gap-5">
                                            <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center font-black text-slate-400 text-sm italic group-hover:scale-110 transition-transform">
                                                {msg.sender.split(' ').map(n => n[0]).join('')}
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-3">
                                                    <h3 className="font-black text-slate-900 text-lg group-hover:text-sky-600 transition-colors">{msg.sender}</h3>
                                                    <span className={cn(
                                                        "px-2.5 py-1 rounded-full text-[8px] font-black uppercase tracking-widest border",
                                                        msg.priority === 'Alta' ? 'bg-rose-50 text-rose-600 border-rose-100' :
                                                            msg.priority === 'Media' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                                                                'bg-sky-50 text-sky-600 border-sky-100'
                                                    )}>
                                                        {msg.priority}
                                                    </span>
                                                </div>
                                                <p className="text-xs text-slate-500 font-bold italic mt-0.5">{msg.subject}</p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-6 pl-19">
                                            <div className="flex items-center gap-2 text-[10px] text-slate-400 font-black uppercase tracking-widest">
                                                <Clock className="w-3.5 h-3.5" />
                                                {msg.date}
                                            </div>
                                            <div className="flex items-center gap-2 text-[10px] text-sky-500 font-black uppercase tracking-widest">
                                                <ShieldCheck className="w-3.5 h-3.5" />
                                                {msg.type}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center relative z-10">
                                        <Button size="icon" className="h-12 w-12 rounded-2xl bg-white border border-slate-200 text-slate-300 group-hover:bg-sky-600 group-hover:text-white group-hover:border-sky-600 transition-all shadow-sm">
                                            <Send className="w-5 h-5 group-hover:-rotate-45 transition-transform" />
                                        </Button>
                                    </div>

                                    {/* Unread Indicator Vertical Line */}
                                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-12 bg-sky-500 opacity-0 group-hover:opacity-100 transition-opacity rounded-r-full"></div>
                                </div>
                            ))}
                        </div>

                        {/* Footer / Info Area */}
                        <div className="p-10 bg-slate-50/30 border-t border-slate-100 mt-auto text-center space-y-4">
                            <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3">
                                <Database className="w-4 h-4" />
                                Sincronizado con el Servidor Central FIPA
                            </p>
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
