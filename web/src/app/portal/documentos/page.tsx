"use client";

import { useState } from "react";
import {
    Files,
    Upload,
    CheckCircle2,
    Clock,
    AlertCircle,
    FileText,
    User,
    Church,
    ShieldCheck,
    ChevronRight,
    Loader2,
    Image as ImageIcon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/components/shared/toast";

export default function DocumentosPage() {
    const { members, uploadDocument } = useApp();
    const { showToast } = useToast();
    const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'verified'>('all');
    const [isUploading, setIsUploading] = useState<string | null>(null);

    // In this demo, we use "Pastor Demo" (P002)
    const pastor = members.find(m => m.id === "P002") || members[0];
    const requirements = pastor.documents;

    const filtered = requirements.filter(r => {
        if (activeTab === 'pending') return r.status === 'pending' || r.status === 'uploaded' || r.status === 'rejected';
        if (activeTab === 'verified') return r.status === 'verified';
        return true;
    });

    const handleSimulatedUpload = (docId: string) => {
        setIsUploading(docId);
        setTimeout(() => {
            uploadDocument(pastor.id, docId);
            setIsUploading(null);
            showToast("Documento subido con éxito. Iniciando revisión federal.", "success");
        }, 1500);
    };

    return (
        <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-1">
                    <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Gestión de Documentación</h1>
                    <p className="text-slate-500 font-medium tracking-tight">Cargue los requisitos legales para su legajo federal.</p>
                </div>
                <div className="bg-white p-1 rounded-2xl border border-slate-200 flex gap-1 shadow-sm">
                    {[
                        { id: 'all', label: 'Todos' },
                        { id: 'pending', label: 'Pendientes' },
                        { id: 'verified', label: 'Verificados' },
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as any)}
                            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === tab.id ? 'bg-primary text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-10">
                {/* Main List */}
                <div className="lg:col-span-2 space-y-4">
                    {filtered.map((item) => (
                        <div key={item.id} className="group bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex items-center gap-6">
                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${item.status === 'verified' ? 'bg-emerald-50 text-emerald-600' :
                                item.status === 'uploaded' ? 'bg-blue-50 text-blue-600' :
                                    item.status === 'rejected' ? 'bg-red-50 text-red-600' : 'bg-slate-50 text-slate-400'
                                }`}>
                                {item.id === 'doc9' ? <ImageIcon className="w-5 h-5" /> : item.category === 'Iglesia' ? <Church className="w-5 h-5" /> : <User className="w-5 h-5" />}
                            </div>

                            <div className="flex-1 space-y-1">
                                <div className="flex items-center gap-2">
                                    <h3 className="font-bold text-slate-900">{item.title}</h3>
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.category}</span>
                                </div>
                                <div className="flex items-center gap-4 text-xs font-medium">
                                    {item.status === 'verified' && (
                                        <span className="flex items-center gap-1 text-emerald-600 font-bold">
                                            <CheckCircle2 className="w-3.5 h-3.5" /> Verificado
                                        </span>
                                    )}
                                    {item.status === 'uploaded' && (
                                        <span className="flex items-center gap-1 text-blue-600 font-bold">
                                            <Clock className="w-3.5 h-3.5" /> En Revisión
                                        </span>
                                    )}
                                    {item.status === 'pending' && (
                                        <span className="flex items-center gap-1 text-amber-500 font-bold">
                                            <AlertCircle className="w-3.5 h-3.5" /> Pendiente
                                        </span>
                                    )}
                                    {item.status === 'rejected' && (
                                        <span className="flex items-center gap-1 text-red-500 font-bold">
                                            <XCircle className="w-3.5 h-3.5" /> Rechazado
                                        </span>
                                    )}
                                    <span className="text-slate-400 tracking-tight">Actualizado: {item.date}</span>
                                </div>
                            </div>

                            {item.status === 'pending' || item.status === 'rejected' ? (
                                <Button
                                    onClick={() => handleSimulatedUpload(item.id)}
                                    disabled={isUploading === item.id}
                                    className="rounded-xl h-10 px-6 font-black uppercase text-[10px] tracking-widest bg-primary hover:bg-primary/95"
                                >
                                    {isUploading === item.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : "Subir"}
                                </Button>
                            ) : (
                                <Button variant="ghost" size="icon" className="rounded-xl hover:bg-slate-50">
                                    <ChevronRight className="w-5 h-5 text-slate-300" />
                                </Button>
                            )}
                        </div>
                    ))}
                </div>

                {/* Info & Guide */}
                <div className="space-y-8">
                    <div className="p-8 rounded-[2.5rem] border border-slate-200 bg-white space-y-6 shadow-sm">
                        <h3 className="font-bold text-slate-900 flex items-center gap-3">
                            <ShieldCheck className="w-5 h-5 text-primary" />
                            Estado del Legajo
                        </h3>
                        <div className="space-y-5">
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-slate-500 font-medium">Requisitos:</span>
                                <span className="font-black text-slate-900">{pastor.uploads} / {pastor.total}</span>
                            </div>
                            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden p-0.5">
                                <div
                                    className="h-full bg-primary rounded-full transition-all duration-1000 flex items-center justify-end px-1"
                                    style={{ width: `${(pastor.uploads / pastor.total) * 100}%` }}
                                >
                                    <div className="w-1 h-1 bg-white/50 rounded-full"></div>
                                </div>
                            </div>
                            <p className="text-[10px] text-slate-400 leading-relaxed italic text-center font-medium">
                                Una vez completado el 100%, la secretaría nacional habilitará su vigencia ministerial.
                            </p>
                        </div>
                    </div>

                    <div className="p-8 rounded-[2.5rem] border border-slate-200 bg-slate-50/50 space-y-6">
                        <h3 className="font-bold text-slate-900 flex items-center gap-3">
                            <FileText className="w-5 h-5 text-primary" />
                            Especificaciones
                        </h3>
                        <ul className="space-y-4 text-[11px] text-slate-600 leading-relaxed font-medium">
                            <li className="flex gap-2">
                                <span className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5 shrink-0"></span>
                                La Foto Carnet debe ser a color, fondo blanco y de buena calidad.
                            </li>
                            <li className="flex gap-2">
                                <span className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5 shrink-0"></span>
                                Los documentos escaneados deben estar en formato PDF o Imagen clara.
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}

function XCircle(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <circle cx="12" cy="12" r="10" />
            <path d="m15 9-6 6" />
            <path d="m9 9 6 6" />
        </svg>
    )
}
