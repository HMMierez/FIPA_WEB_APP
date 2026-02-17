"use client";

import { CreditCard, Download, Share2, ShieldCheck, MapPin, QrCode, Globe, CheckCircle2, Clock, AlertCircle, Church, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useApp } from "@/context/AppContext";
import { useState } from "react";

export default function CredencialPage() {
    const { members } = useApp();
    const [isFlipped, setIsFlipped] = useState(false);

    // Use Demo Pastor
    const pastor = members.find(m => m.id === "P002") || members[0];
    const isVigente = pastor.status === 'Activo';

    // "Celeste Argentino" palette based on official flag colors
    const celeste = "#74ACDF";

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="max-w-5xl mx-auto space-y-8 pb-20 animate-in fade-in slide-in-from-bottom-6 duration-1000">

            {/* Header Utilities (Hide on print) */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 print:hidden">
                <div className="space-y-1">
                    <h1 className="text-3xl font-black text-slate-900 tracking-tighter italic">Identidad Ministerial</h1>
                    <p className="text-slate-500 font-medium text-sm tracking-tight">Gestione su identificación oficial y validación federal.</p>
                </div>
                <div className="flex gap-3">
                    <Button
                        variant="outline"
                        onClick={() => setIsFlipped(!isFlipped)}
                        className="rounded-2xl border-slate-200 bg-white shadow-sm hover:border-sky-300 transition-all px-6"
                    >
                        <RotateCcw className={`w-4 h-4 mr-2 text-sky-500 transition-transform duration-700 ${isFlipped ? 'rotate-180' : ''}`} />
                        {isFlipped ? "Ver Frente" : "Ver Dorso"}
                    </Button>
                    <Button
                        onClick={handlePrint}
                        className="rounded-2xl bg-sky-600 text-white hover:bg-sky-700 shadow-xl shadow-sky-100 font-bold px-8 border-b-4 border-sky-800 active:border-b-0 active:translate-y-1 transition-all"
                    >
                        <Printer className="w-4 h-4 mr-2" />
                        Imprimir / Descargar PDF
                    </Button>
                </div>
            </div>

            <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">

                {/* THE CREDENTIAL (Primary element, order-1 on all devices) */}
                <div className="lg:col-span-7 flex justify-center order-1">
                    <div className="perspective-1000 w-full flex justify-center py-4 sm:py-0">
                        <div id="credential-card" className={`relative w-[340px] h-[540px] sm:w-[360px] sm:h-[570px] transition-all duration-1000 preserve-3d ${isFlipped ? '[transform:rotateY(180deg)]' : ''} print:rotate-0 print:m-0`}>

                            {/* FRONT SIDE */}
                            <div className="absolute inset-0 [backface-visibility:hidden] rounded-[2.5rem] bg-white shadow-[0_40px_100px_-20px_rgba(116,172,223,0.3)] overflow-hidden border border-slate-200 flex flex-col p-8 print:shadow-none print:border print:border-slate-300">
                                {/* Background Layers */}
                                <div className="absolute inset-0 z-0">
                                    {/* Map of Argentina Watermark */}
                                    <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center opacity-[0.05] pointer-events-none">
                                        <svg width="240" height="420" viewBox="0 0 100 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M50 10 L60 20 L55 40 L65 60 L70 80 L60 100 L65 120 L55 150 L45 180 L35 170 L40 150 L30 130 L35 110 L25 90 L30 70 L20 50 L35 40 L30 20 Z" fill={celeste} />
                                        </svg>
                                    </div>
                                    {/* National Stripes */}
                                    <div className="absolute left-0 top-0 w-2 h-full bg-sky-200/40"></div>
                                    <div className="absolute right-0 top-0 w-2 h-full bg-sky-200/40"></div>
                                </div>

                                <div className="relative z-10 h-full flex flex-col">
                                    {/* Header */}
                                    <div className="flex items-center gap-4 border-b border-sky-100 pb-6 mb-8">
                                        <div className="relative w-14 h-14 bg-white rounded-2xl p-1 shadow-sm border border-sky-50">
                                            <Image src="/logo.png" alt="FIPA" fill className="object-contain p-1" />
                                        </div>
                                        <div className="flex-1">
                                            <h2 className="text-sky-800 font-black text-[12px] uppercase tracking-tighter leading-none">Federación de Iglesias</h2>
                                            <h2 className="text-sky-800 font-black text-[12px] uppercase tracking-tighter leading-none">Pentecostales Autónomas</h2>
                                            <div className="flex items-center gap-2 mt-1.5">
                                                <span className="h-[2px] w-5 bg-sky-400"></span>
                                                <p className="text-[8px] font-black text-sky-400 uppercase tracking-widest leading-none">República Argentina</p>
                                                <span className="h-[2px] w-5 bg-sky-400"></span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Photo Section */}
                                    <div className="flex flex-col items-center gap-6 mb-8 text-center px-2">
                                        <div className="relative p-2.5 bg-sky-50 border border-sky-100 rounded-[2.5rem]">
                                            <div className="w-32 h-40 sm:w-36 sm:h-44 rounded-3xl bg-white border-2 border-sky-200 overflow-hidden shadow-2xl relative z-20">
                                                {pastor.photoUrl ? (
                                                    <Image src={pastor.photoUrl} alt={pastor.name} fill className="object-cover" />
                                                ) : (
                                                    <div className="absolute inset-0 flex flex-col items-center justify-center text-sky-100 bg-sky-50/50">
                                                        <ShieldCheck className="w-16 h-16 opacity-10 text-sky-400" />
                                                        <span className="text-[9px] font-black uppercase tracking-widest mt-2 opacity-30 text-sky-400">ID MINISTERIAL</span>
                                                    </div>
                                                )}
                                            </div>
                                            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 z-30 px-5 py-2 bg-sky-600 text-white font-black text-[10px] rounded-full shadow-lg border-2 border-white uppercase tracking-widest">
                                                CR. FEDERADA
                                            </div>
                                        </div>
                                        <div className="space-y-1.5 pt-2">
                                            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-none uppercase drop-shadow-sm">{pastor.name}</h1>
                                            <div className="flex items-center justify-center gap-2 text-sky-600 text-[11px] font-black uppercase tracking-[0.15em]">
                                                <Church className="w-3.5 h-3.5" />
                                                <span className="truncate max-w-[220px]">{pastor.church}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Main Info */}
                                    <div className="grid grid-cols-2 gap-4 py-5 border-y border-sky-50 bg-sky-50/20 px-4 rounded-3xl mx-1 shadow-inner">
                                        <div className="space-y-1.5">
                                            <p className="text-[9px] text-sky-400 font-black uppercase tracking-[0.15em]">DNI / Identidad</p>
                                            <p className="text-base font-black text-slate-900 font-mono tracking-tighter">{pastor.dni}</p>
                                        </div>
                                        <div className="space-y-1.5 border-l border-sky-100 pl-4">
                                            <p className="text-[9px] text-sky-400 font-black uppercase tracking-[0.15em]">Vigencia</p>
                                            <p className={`text-base font-black tracking-tighter ${isVigente ? 'text-emerald-600' : 'text-amber-500'}`}>
                                                {isVigente ? pastor.validity : 'TRÁMITE'}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Legal Note */}
                                    <div className="mt-8 px-4 py-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-2.5">
                                        <AlertCircle className="w-3.5 h-3.5 mt-0.5 shrink-0 text-sky-400" />
                                        <p className="text-[8px] font-bold text-slate-400 leading-normal italic text-justify uppercase tracking-tighter">
                                            No se autoriza al titular a efectuar trámites, firma de convenios o representatividad en nombre de la Federación, ni recibir aportes federales.
                                        </p>
                                    </div>

                                    {/* Footer Stripe */}
                                    <div className="mt-auto h-14 -mx-8 bg-sky-100 flex items-center justify-center relative overflow-hidden">
                                        <div className="absolute inset-0 bg-white h-5 top-1/2 -translate-y-1/2 shadow-sm"></div>
                                        <div className="relative z-10 px-10 w-full flex justify-between items-center">
                                            <div className="space-y-0.5">
                                                <p className="text-[10px] font-black italic text-sky-800 leading-none">FIPA FEDERAL</p>
                                                <p className="text-[7px] font-black text-sky-400 uppercase tracking-widest leading-none mt-0.5">Carnet Único Nacional</p>
                                            </div>
                                            <QrCode className="w-9 h-9 text-sky-800 opacity-60" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* BACK SIDE (Hide on print - unless user wants double sided, but usually front is enough for digital) */}
                            <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-[2.5rem] bg-slate-50 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.15)] overflow-hidden border border-slate-200 flex flex-col p-8 text-center ring-inset ring-8 ring-sky-50 print:hidden">
                                <div className="space-y-8 flex-1 flex flex-col justify-center">
                                    <div className="space-y-3">
                                        <div className="p-4 bg-white rounded-3xl inline-block shadow-md border border-sky-100">
                                            <Image src="/logo.png" alt="Identity" width={50} height={50} />
                                        </div>
                                        <p className="text-[11px] font-black text-sky-900 uppercase tracking-[0.3em] pt-4 leading-none">Normas de Convivencia</p>
                                        <div className="w-16 h-1 bg-sky-400 mx-auto rounded-full"></div>
                                    </div>
                                    <p className="text-[10px] text-slate-500 leading-relaxed font-bold px-8 italic">
                                        "Hacedlo todo para la gloria de Dios. Somos un solo cuerpo en Cristo Jesús."
                                    </p>
                                    <div className="space-y-10 pt-8">
                                        <div className="space-y-2">
                                            <div className="w-44 h-[1px] bg-sky-200 mx-auto"></div>
                                            <p className="text-[8px] font-black uppercase text-sky-800 tracking-tighter">Secretaría Nacional FIPA</p>
                                            <p className="text-[7px] font-bold text-slate-400 uppercase tracking-widest">Legajo Nro 2253</p>
                                        </div>
                                        <div className="space-y-2">
                                            <div className="w-44 h-[1px] bg-sky-200 mx-auto"></div>
                                            <p className="text-[8px] font-black uppercase text-sky-800 tracking-tighter">Presidencia Ejecutiva Federal</p>
                                            <p className="text-[7px] font-bold text-slate-400 uppercase tracking-widest">R.N.C. Registro de Culto</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-auto py-5 bg-sky-900 -mx-8 -mb-8 rounded-b-[2.5rem] flex items-center justify-center gap-4 text-white">
                                    <div className="w-2 h-2 rounded-full bg-sky-300 animate-pulse"></div>
                                    <p className="text-[8px] font-black uppercase tracking-[0.4em] font-mono">DERECHO FEDERAL RESERVADO</p>
                                    <div className="w-2 h-2 rounded-full bg-sky-300 animate-pulse"></div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                {/* UTILITIES SIDEBAR (Hide on print, order-2) */}
                <div className="lg:col-span-5 space-y-8 order-2 print:hidden">
                    <div className="p-10 rounded-[3rem] bg-white border border-slate-100 shadow-xl shadow-slate-200/50 space-y-8 flex flex-col items-center text-center">
                        <div className="p-6 bg-sky-50 rounded-[3rem] border border-sky-100 shadow-inner group">
                            <QrCode className="w-36 h-36 text-sky-900 transition-transform group-hover:scale-95 duration-500" />
                        </div>
                        <div className="space-y-3 px-2">
                            <h3 className="text-2xl font-black text-slate-900 tracking-tight">Escanear para Validar</h3>
                            <p className="text-[13px] text-slate-500 leading-relaxed font-medium">
                                Cualquier autoridad puede validar su vigencia oficial apuntando su cámara a este código QR dinámico.
                            </p>
                        </div>
                        <div className={`w-full py-5 rounded-[2rem] flex items-center justify-center gap-4 border transition-all duration-500 px-6 ${isVigente
                                ? 'bg-emerald-50 text-emerald-600 border-emerald-100 shadow-[0_10px_30px_rgba(16,185,129,0.1)] scale-105'
                                : 'bg-amber-50 text-amber-600 border-amber-100'
                            }`}>
                            {isVigente ? <CheckCircle2 className="w-6 h-6 animate-bounce-slow" /> : <Clock className="w-6 h-6" />}
                            <div className="text-left">
                                <p className="font-black uppercase tracking-widest text-[10px] leading-tight">Estado Federal</p>
                                <p className="font-bold text-sm tracking-tight">{isVigente ? 'Ministro Habilitado' : 'Validación Pendiente'}</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-8 rounded-[2.5rem] bg-slate-900 shadow-2xl shadow-slate-900/10 text-white space-y-4">
                        <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                            <ShieldCheck className="w-7 h-7 text-sky-400" />
                        </div>
                        <h3 className="font-extrabold text-xl tracking-tight">Garantía Legislativa</h3>
                        <p className="text-[11px] text-slate-400 leading-relaxed font-medium">
                            El portador de este carnet está amparado por la personería jurídica de la Federación y los tratados internacionales de Libertad de Culto.
                        </p>
                        <div className="pt-4 flex gap-4 mt-2 border-t border-white/5">
                            <div className="flex-1 text-center">
                                <p className="text-[10px] font-black text-sky-400">PASO 1</p>
                                <p className="text-[8px] font-bold text-slate-500 uppercase mt-1">Imprimir</p>
                            </div>
                            <div className="flex-1 text-center border-x border-white/5">
                                <p className="text-[10px] font-black text-sky-400">PASO 2</p>
                                <p className="text-[8px] font-bold text-slate-500 uppercase mt-1">Plastificar</p>
                            </div>
                            <div className="flex-1 text-center">
                                <p className="text-[10px] font-black text-sky-400">PASO 3</p>
                                <p className="text-[8px] font-bold text-slate-500 uppercase mt-1">Exhibir</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            {/* Global & Print Styles */}
            <style jsx global>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 2s infinite ease-in-out;
        }

        @media print {
          /* Hide everything except the card */
          body * {
            visibility: hidden;
          }
          #credential-card, #credential-card * {
            visibility: visible;
          }
          
          /* Position fixed to the top left of the print page */
          #credential-card {
            visibility: visible !important;
            position: absolute !important;
            left: 50% !important;
            top: 50px !important;
            transform: translateX(-50%) scale(1) !important;
            box-shadow: none !important;
            border: 1px solid #ccc !important;
          }

          /* General print resets */
          @page {
            size: auto;
            margin: 0mm;
          }
          html, body {
            height: 100%;
            margin: 0 !important; 
            padding: 0 !important;
            overflow: visible !important;
          }
          
          /* Fix background graphics for printing */
          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        }
      `}</style>
        </div>
    );
}

function RotateCcw(props: any) {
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
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
        </svg>
    );
}
