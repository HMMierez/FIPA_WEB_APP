"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    BarChart3,
    Users,
    UserCheck,
    Settings,
    LogOut,
    FileText,
    ShieldAlert,
    Menu,
    X
} from "lucide-react";
import { useState } from "react";

const adminItems = [
    { label: "Dashboard", href: "/admin", icon: BarChart3 },
    { label: "Padrones (Miembros)", href: "/admin/miembros", icon: Users },
    { label: "Validaciones", href: "/admin/aprobaciones", icon: UserCheck },
    { label: "Tesorería / Cuotas", href: "/admin/contabilidad", icon: FileText },
    { label: "Consultas Web", href: "/admin/consultas", icon: FileText },
];

export function AdminSidebar() {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            {/* Mobile Toggle - Serious design */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden fixed bottom-6 right-6 z-[60] w-14 h-14 bg-slate-900 text-white rounded-full shadow-2xl flex items-center justify-center border-2 border-slate-700 active:scale-95 transition-all"
            >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-40 lg:hidden"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={cn(
                "fixed inset-y-0 left-0 z-50 w-72 bg-slate-900/40 backdrop-blur-2xl text-slate-300 border-r border-white/5 transform transition-all duration-500 ease-in-out lg:translate-x-0 lg:static lg:inset-0",
                isOpen ? "translate-x-0" : "-translate-x-full"
            )}>
                {/* Subtle Watermark for Admin */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.05] rotate-12 pointer-events-none w-full flex justify-center grayscale invert">
                    <Image src="/logo.png" alt="Institutional" width={300} height={300} />
                </div>

                <div className="flex flex-col h-full relative z-10">
                    {/* Admin Header */}
                    <div className="p-8 border-b border-white/10 flex items-center gap-4 bg-white/5">
                        <div className="w-10 h-10 relative bg-white/10 rounded-xl p-1 shadow-sm border border-white/10 backdrop-blur-sm">
                            <Image src="/logo.png" alt="Logo" fill className="object-contain" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-sm font-black text-white tracking-widest uppercase italic leading-none">FIPA ADMIN</span>
                            <span className="text-[9px] uppercase tracking-[0.3em] text-sky-400 font-black mt-1">Gestión Federal</span>
                        </div>
                    </div>

                    <nav className="flex-1 p-6 space-y-2">
                        {adminItems.map((item) => {
                            const active = pathname === item.href;
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className={cn(
                                        "flex items-center gap-4 px-5 py-3.5 rounded-2xl text-sm font-bold transition-all group",
                                        active
                                            ? "bg-sky-600 text-white shadow-xl shadow-sky-900/50 border-b-4 border-sky-800"
                                            : "text-slate-400 hover:bg-white/5 hover:text-white"
                                    )}
                                >
                                    <item.icon className={cn("w-5 h-5 transition-transform group-hover:scale-110", active ? "text-white" : "text-slate-500 group-hover:text-sky-400")} />
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="p-6 border-t border-white/10 space-y-2 bg-black/20">
                        <Link href="/admin/seguridad" className="flex items-center gap-3 px-4 py-2 text-xs font-black text-slate-500 hover:text-sky-400 transition-colors uppercase tracking-[0.2em]">
                            <ShieldAlert className="w-4 h-4" />
                            Seguridad
                        </Link>
                        <button
                            onClick={() => window.location.href = '/login'}
                            className="flex items-center gap-3 px-4 py-3 w-full text-left text-xs font-black text-rose-400 hover:bg-rose-500/10 rounded-2xl transition-all uppercase tracking-[0.2em]"
                        >
                            <LogOut className="w-4 h-4" />
                            Cerrar Sesión
                        </button>
                    </div>
                </div>
            </aside>
        </>
    );
}
