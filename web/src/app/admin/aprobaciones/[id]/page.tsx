"use client";

import { useState } from "react";
import {
    ArrowLeft,
    CheckCircle2,
    XCircle,
    FileText,
    Eye,
    ChevronRight,
    ShieldCheck,
    AlertTriangle,
    Download,
    Clock,
    ExternalLink,
    ChevronLeft,
    Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/components/shared/toast";

export default function DetalleAprobacion() {
    const router = useRouter();
    const params = useParams();
    const { members, updateDocumentStatus } = useApp();
    const { showToast } = useToast();
    const [loadingAction, setLoadingAction] = useState<string | null>(null);
    const [showSuccess, setShowSuccess] = useState(false);

    const memberId = params.id as string;
    const pastor = members.find(m => m.id === memberId) || members[0];
    const [selectedDocId, setSelectedDocId] = useState(pastor.documents[0]?.id);
    const selectedDoc = pastor.documents.find(d => d.id === selectedDocId) || pastor.documents[0];

    const handleAction = (status: 'verified' | 'rejected') => {
        setLoadingAction(status);
        setTimeout(() => {
            updateDocumentStatus(pastor.id, selectedDoc.id, status);
            setLoadingAction(null);
            if (status === 'verified') {
                showToast(`Documento "${selectedDoc.title}" verificado correctamente.`, "success");
            } else {
                showToast(`Se ha rechazado el documento. El pastor recibirá una notificación.`, "warning");
            }
        }, 800);
    };

    const handleFinalApprove = () => {
        setLoadingAction('final');
        setTimeout(() => {
            // For demo, approve all remaining
            pastor.documents.forEach(d => {
                if (d.status !== 'verified') updateDocumentStatus(pastor.id, d.id, 'verified');
            });
            setShowSuccess(true);
            setLoadingAction(null);
            showToast("Legajo aprobado íntegramente. Notificando al pastor.", "success");
        }, 2000);
    };

    if (showSuccess) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-8 animate-in zoom-in duration-500">
                <div className="w-24 h-24 bg-emerald-500 text-white rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-emerald-500/30">
                    <ShieldCheck className="w-12 h-12" />
                </div>
                <div className="space-y-2">
                    <h2 className="text-3xl font-black text-slate-900">¡Legajo Aprobado!</h2>
                    <p className="text-slate-500 font-medium">El pastor ya puede visualizar su credencial vigente en su portal.</p>
                </div>
                <Link href="/admin/aprobaciones">
                    <Button className="rounded-2xl bg-primary h-14 px-8 font-bold">Volver al Panel</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto space-y-8 pb-12 animate-in fade-in duration-700">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                    <Link href="/admin/aprobaciones">
                        <Button variant="outline" size="icon" className="rounded-2xl bg-white border-slate-200">
                            <ArrowLeft className="w-5 h-5" />
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Inspección de Legajo</h1>
                        <div className="flex items-center gap-2 text-slate-500 font-medium text-xs">
                            <span className="text-primary font-black uppercase tracking-wider">{pastor.name}</span>
                            <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                            <span>{pastor.church}</span>
                        </div>
                    </div>
                </div>
                <div className="flex gap-3">
                    <Button
                        onClick={handleFinalApprove}
                        disabled={loadingAction === 'final'}
                        className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 shadow-lg shadow-emerald-600/20"
                    >
                        {loadingAction === 'final' ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <ShieldCheck className="mr-2 w-4 h-4" />}
                        Aprobar Afiliación Completa
                    </Button>
                </div>
            </div>

            <div className="grid lg:grid-cols-12 gap-10">
                {/* Sidebar: Document List */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
                        <div className="p-6 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Requisitos FIPA</p>
                            <span className="text-xs font-bold text-primary">{pastor.uploads}/{pastor.total}</span>
                        </div>
                        <div className="divide-y divide-slate-50 max-h-[500px] overflow-y-auto">
                            {pastor.documents.map((doc) => (
                                <button
                                    key={doc.id}
                                    onClick={() => setSelectedDocId(doc.id)}
                                    className={`w-full p-5 flex items-center justify-between transition-all text-left ${selectedDoc.id === doc.id ? 'bg-primary/5 border-l-4 border-l-primary' : 'hover:bg-slate-50'
                                        }`}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${doc.status === 'verified' ? 'bg-emerald-50 text-emerald-500' :
                                            doc.status === 'uploaded' ? 'bg-blue-50 text-blue-500' :
                                                doc.status === 'rejected' ? 'bg-red-50 text-red-500' : 'bg-slate-50 text-slate-400'
                                            }`}>
                                            <FileText className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-[13px] font-bold text-slate-900 leading-tight">{doc.title}</p>
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">{doc.category}</span>
                                                {doc.status === 'uploaded' && <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></div>}
                                            </div>
                                        </div>
                                    </div>
                                    <ChevronRight className={`w-4 h-4 transition-transform ${selectedDoc.id === doc.id ? 'text-primary translate-x-1' : 'text-slate-300'}`} />
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Workspace */}
                <div className="lg:col-span-8 space-y-8">
                    <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col h-[650px]">
                        <div className="p-8 border-b border-slate-50 flex items-center justify-between bg-white relative z-10">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400">
                                    <Eye className="w-6 h-6" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-slate-900">{selectedDoc.title}</h2>
                                    {selectedDoc.status === 'pending' ? (
                                        <p className="text-xs text-amber-500 font-bold flex items-center gap-1">
                                            <Clock className="w-3.5 h-3.5" /> El pastor aún no subió este archivo
                                        </p>
                                    ) : (
                                        <p className="text-xs text-slate-500 font-medium">Visualización del documento federado.</p>
                                    )}
                                </div>
                            </div>
                            <Button variant="ghost" size="sm" className="rounded-xl font-bold text-primary">
                                <Download className="w-4 h-4 mr-2" /> Descargar
                            </Button>
                        </div>

                        {/* Viewer Area */}
                        <div className="flex-1 bg-slate-100 flex items-center justify-center relative p-12">
                            {selectedDoc.status === 'pending' ? (
                                <div className="text-center space-y-4 max-w-xs">
                                    <FileText className="w-16 h-16 text-slate-200 mx-auto" />
                                    <p className="text-slate-400 text-sm font-medium">Este espacio se activará cuando el pastor suba el documento correspondiente.</p>
                                </div>
                            ) : (
                                <div className="relative z-10 w-full max-w-lg aspect-[1/1.4] bg-white shadow-2xl rounded-lg border-t-8 border-primary flex items-center justify-center">
                                    <p className="text-slate-300 font-black text-4xl rotate-12 select-none">MOCK PREVIEW</p>
                                </div>
                            )}
                        </div>

                        {/* Decision Bar */}
                        <div className="p-8 bg-slate-50 border-t border-slate-100 relative z-10">
                            {selectedDoc.status === 'pending' ? (
                                <div className="text-center text-xs font-bold text-slate-400 uppercase tracking-widest">Esperando acción del afiliado</div>
                            ) : selectedDoc.status === 'verified' ? (
                                <div className="flex items-center justify-center gap-2 text-emerald-600 font-bold">
                                    <CheckCircle2 className="w-5 h-5" /> Documento Verificado el {selectedDoc.date}
                                </div>
                            ) : (
                                <div className="flex gap-4">
                                    <Button
                                        disabled={!!loadingAction}
                                        onClick={() => handleAction('verified')}
                                        className="flex-1 h-14 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl shadow-lg shadow-emerald-500/10"
                                    >
                                        {loadingAction === 'verified' ? <Loader2 className="w-5 h-5 animate-spin" /> : "Aprobar Documento"}
                                    </Button>
                                    <Button
                                        disabled={!!loadingAction}
                                        onClick={() => handleAction('rejected')}
                                        variant="outline"
                                        className="flex-1 h-14 bg-white border-red-100 text-red-500 font-bold rounded-2xl hover:bg-red-50"
                                    >
                                        {loadingAction === 'rejected' ? <Loader2 className="w-5 h-5 animate-spin" /> : "Rechazar / Pedir Re-subida"}
                                    </Button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
