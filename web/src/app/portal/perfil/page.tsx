"use client";

import { useState } from "react";
import { UserCircle, Church, Phone, MapPin, Calendar, CreditCard, Save, Edit3, User, Mail, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function PerfilPage() {
    const [isEditing, setIsEditing] = useState(false);

    // Mock initial data
    const [userData, setUserData] = useState({
        name: "Pastor Demo",
        dni: "12.345.678",
        address: "Calle Las Iglesias 123, Buenos Aires",
        civilStatus: "Casado",
        birthDate: "15/05/1980",
        phone: "+54 9 11 5555-5555",
        email: "pastor@fipa.com",
        validity: "31/12/2026",
        churchName: "Iglesia Pentecostal de la Gracia",
        ficheroCulto: "1234 (R.N.C.)"
    });

    return (
        <div className="max-w-5xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header Profile */}
            <section className="bg-white rounded-[2.5rem] border border-slate-200 p-8 shadow-sm flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32"></div>

                <div className="relative w-32 h-32 rounded-[2rem] bg-primary/10 border-4 border-white shadow-xl flex items-center justify-center text-primary text-4xl font-black">
                    PD
                </div>

                <div className="flex-1 text-center md:text-left space-y-2 relative z-10">
                    <h1 className="text-3xl font-bold text-slate-900">{userData.name}</h1>
                    <div className="flex flex-wrap justify-center md:justify-start gap-3">
                        <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold uppercase tracking-widest border border-slate-200">
                            Pastor Presidente
                        </span>
                        <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-bold uppercase tracking-widest border border-emerald-100">
                            Afiliación Vigente
                        </span>
                    </div>
                </div>

                <Button
                    variant={isEditing ? "default" : "outline"}
                    className="rounded-xl h-12 px-6 font-bold"
                    onClick={() => setIsEditing(!isEditing)}
                >
                    {isEditing ? (
                        <><Save className="w-4 h-4 mr-2" /> Guardar Cambios</>
                    ) : (
                        <><Edit3 className="w-4 h-4 mr-2" /> Editar Contacto</>
                    )}
                </Button>
            </section>

            {/* Security Notice */}
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-100 flex items-start gap-4 mx-2">
                <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-xs text-amber-800 leading-relaxed font-medium">
                    <strong>Seguridad de Datos:</strong> Los campos de identidad (Nombre, DNI) y datos de la congregación son de solo lectura por seguridad federal. Si requiere modificarlos, por favor inicie una solicitud a través del canal oficial de la federación.
                </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                {/* Datos Personales del Pastor */}
                <div className="bg-white rounded-[2.5rem] border border-slate-200 p-10 shadow-sm space-y-8">
                    <h2 className="text-xl font-bold text-slate-900 flex items-center gap-3">
                        <User className="text-primary w-5 h-5" />
                        Datos del Pastor
                    </h2>

                    <div className="grid gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Nombre Completo (Bloqueado)</label>
                            <Input disabled value={userData.name} className="bg-slate-100/50 cursor-not-allowed opacity-70" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">DNI (Bloqueado)</label>
                                <Input disabled value={userData.dni} className="bg-slate-100/50 cursor-not-allowed opacity-70" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Estado Civil</label>
                                <Input disabled value={userData.civilStatus} className="bg-slate-100/50 opacity-70" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-primary/60 ml-1">Correo Electrónico (Editable)</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <Input
                                    disabled={!isEditing}
                                    value={userData.email}
                                    className={`pl-10 ${isEditing ? 'border-primary ring-1 ring-primary/10' : 'bg-slate-50'}`}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">F. de Nacimiento</label>
                                <Input disabled value={userData.birthDate} className="bg-slate-100/50 opacity-70" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-primary/60 ml-1">Teléfono (Editable)</label>
                                <div className="relative">
                                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                    <Input
                                        disabled={!isEditing}
                                        value={userData.phone}
                                        className={`pl-10 ${isEditing ? 'border-primary ring-1 ring-primary/10' : 'bg-slate-50'}`}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Datos de la Iglesia / Congregación */}
                <div className="bg-white rounded-[2.5rem] border border-slate-200 p-10 shadow-sm space-y-8">
                    <h2 className="text-xl font-bold text-slate-900 flex items-center gap-3">
                        <Church className="text-primary w-5 h-5" />
                        Datos de la Congregación
                    </h2>

                    <div className="grid gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Nombre de la Iglesia</label>
                            <Input disabled value={userData.churchName} className="bg-slate-100/50 opacity-70 cursor-not-allowed" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Fichero de Culto</label>
                            <Input disabled value={userData.ficheroCulto} className="bg-slate-100/50 opacity-70 font-mono cursor-not-allowed" />
                        </div>

                        <div className="pt-6 border-t border-slate-100 mt-4">
                            <div className="p-6 rounded-2xl bg-primary shadow-xl shadow-primary/20 text-white space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-xs font-bold uppercase tracking-widest opacity-60">Vigencia Credencial</span>
                                    <CreditCard className="w-5 h-5 text-secondary" />
                                </div>
                                <div className="space-y-1">
                                    <p className="text-xs opacity-70 font-medium">Su registro expira el:</p>
                                    <p className="text-2xl font-bold tracking-tight">{userData.validity}</p>
                                </div>
                                <p className="text-[10px] leading-relaxed opacity-50 uppercase tracking-widest font-bold">
                                    Socio Activo de Pleno Derecho
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
