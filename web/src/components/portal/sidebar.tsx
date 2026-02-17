"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    BarChart3,
    CreditCard,
    UserCircle,
    Files,
    Settings,
    LogOut,
    Menu,
    X,
    Receipt
} from "lucide-react";
import { useState } from "react";

const navItems = [
    { label: "Dashboard", href: "/portal", icon: BarChart3 },
    { label: "Mi Credencial", href: "/portal/credencial", icon: CreditCard },
    { label: "Mi Perfil", href: "/portal/perfil", icon: UserCircle },
    { label: "Documentación", href: "/portal/documentos", icon: Files },
    { label: "Estado de Cuotas", href: "/portal/cuotas", icon: Receipt },
];

export function Sidebar() {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            {/* Mobile Toggle - Improved design */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden fixed bottom-6 right-6 z-[60] w-14 h-14 bg-sky-600 text-white rounded-full shadow-[0_10px_30px_rgba(2,132,199,0.3)] flex items-center justify-center transition-transform hover:scale-105 active:scale-95 border-b-4 border-sky-800"
            >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={cn(
                "fixed inset-y-0 left-0 z-50 w-72 bg-slate-900/40 backdrop-blur-2xl border-r border-white/5 transform transition-all duration-500 ease-in-out lg:translate-x-0 lg:static lg:inset-0",
                isOpen ? "translate-x-0" : "-translate-x-full"
            )}>
                {/* Sol de Mayo Watermark inside sidebar */}
                <div className="absolute top-0 right-0 p-4 opacity-[0.05] rotate-12 pointer-events-none invert grayscale">
                    <Image src="/logo.png" alt="Sun" width={200} height={200} />
                </div>

                <div className="flex flex-col h-full p-8 relative z-10">
                    <div className="flex items-center gap-4 mb-12 px-2">
                        <div className="w-10 h-10 relative bg-white/10 rounded-xl p-1 shadow-sm border border-white/10 backdrop-blur-sm">
                            <Image src="/logo.png" alt="Logo" fill className="object-contain" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xl font-black text-white tracking-tighter leading-none">FIPA <span className="text-sky-400 italic">2.0</span></span>
                            <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest mt-1">Legajo Federal</span>
                        </div>
                    </div>

                    <nav className="flex-1 space-y-2">
                        {navItems.map((item) => {
                            const active = pathname === item.href;
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className={cn(
                                        "flex items-center gap-4 px-5 py-4 rounded-[1.25rem] text-sm font-black transition-all group",
                                        active
                                            ? "bg-sky-600 text-white shadow-xl shadow-sky-900/50 border-b-4 border-sky-800"
                                            : "text-slate-400 hover:bg-white/5 hover:text-sky-400"
                                    )}
                                >
                                    <item.icon className={cn("w-5 h-5 transition-transform group-hover:scale-110", active ? "text-white" : "text-slate-500 group-hover:text-sky-400")} />
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="pt-8 mt-4 border-t border-white/10 space-y-2">
                        <div className="p-4 rounded-2xl bg-sky-900/50 border border-sky-500/20 mb-6 hidden lg:block backdrop-blur-sm">
                            <p className="text-[10px] font-black text-sky-400 uppercase tracking-widest leading-none mb-2">Vigencia 2026</p>
                            <p className="text-[9px] text-sky-200/70 font-bold leading-relaxed">
                                Mantenga su documentación al día para asegurar su vigencia ministerial federal.
                            </p>
                        </div>

                        <Link href="/portal/soporte" className="flex items-center gap-3 px-4 py-2 text-xs font-black text-slate-500 hover:text-sky-400 transition-colors uppercase tracking-widest">
                            <Settings className="w-4 h-4" />
                            Soporte
                        </Link>
                        <button
                            onClick={() => window.location.href = '/login'}
                            className="flex items-center gap-3 px-4 py-3 w-full text-left text-xs font-black text-rose-400 hover:bg-rose-500/10 rounded-2xl transition-all uppercase tracking-widest"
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
