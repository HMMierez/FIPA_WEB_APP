"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { LogIn, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { href: "/", label: "Inicio" },
        { href: "/quienes-somos", label: "Identidad" },
        { href: "/agenda", label: "Agenda" },
        { href: "/fotos", label: "Galería" },
        { href: "/novedades", label: "Novedades" },
        { href: "/beneficios", label: "Beneficios" },
    ];

    return (
        <header className={cn(
            "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
            scrolled
                ? "bg-white/95 backdrop-blur-xl h-16 border-sky-100 shadow-sm"
                : "bg-white h-20 border-transparent"
        )}>
            <div className="container mx-auto px-4 h-full flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3 group shrink-0">
                    <div className="relative w-10 h-10 md:w-11 md:h-11 transition-transform group-hover:scale-110">
                        <Image
                            src="/logo.png"
                            alt="FIPA Logo"
                            fill
                            className="object-contain"
                            priority
                        />
                    </div>
                    <div className="flex flex-col leading-none">
                        <span className="text-xl md:text-2xl font-black text-slate-900 tracking-tighter italic">FIPA <span className="text-sky-600">2.0</span></span>
                        <span className="text-[7px] md:text-[8px] font-black uppercase tracking-[0.3em] text-slate-400 mt-0.5">Plataforma Federal</span>
                    </div>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden xl:flex items-center gap-10 text-[11px] font-black uppercase tracking-[0.2em] text-slate-500">
                    {navLinks.map((link) => (
                        <Link key={link.href} href={link.href} className="hover:text-sky-600 transition-all hover:translate-y-[-2px] relative group">
                            {link.label}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-sky-500 transition-all group-hover:w-full"></span>
                        </Link>
                    ))}
                    <Link href="/fipa-joven" className="px-4 py-1.5 bg-slate-900 text-sky-400 rounded-full hover:bg-sky-500 hover:text-white transition-all shadow-xl shadow-slate-900/20 border border-white/5">
                        Fipa Joven
                    </Link>
                </nav>

                <div className="flex items-center gap-2 md:gap-4">
                    <Button variant="default" size="sm" asChild className="relative overflow-hidden group flex h-11 md:h-12 px-6 md:px-8 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white font-black text-[10px] md:text-[11px] uppercase tracking-[0.15em] border-b-4 border-sky-800 shadow-[0_10px_20px_-5px_rgba(2,132,199,0.4)] active:scale-95 transition-all active:border-b-0 active:translate-y-1">
                        <Link href="/login">
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                            <LogIn className="mr-3 h-4 w-4 md:h-5 md:w-5" />
                            <span className="hidden md:inline">Portal Afiliados</span>
                            <span className="inline md:hidden">Portal</span>
                        </Link>
                    </Button>

                    {/* Mobile Menu Toggle */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="xl:hidden p-2 text-slate-900 hover:bg-slate-100 rounded-xl transition-colors"
                    >
                        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <div className={cn(
                "fixed inset-0 top-[64px] z-40 bg-white/95 backdrop-blur-2xl xl:hidden transition-all duration-500 ease-in-out transform",
                isOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
            )}>
                <nav className="container mx-auto px-6 py-12 flex flex-col gap-6">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className="text-2xl font-black text-slate-900 uppercase tracking-tighter border-b border-slate-100 pb-4 flex justify-between items-center group"
                        >
                            {link.label}
                            <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-sky-600 group-hover:text-white transition-all">
                                <Menu className="w-4 h-4" />
                            </div>
                        </Link>
                    ))}
                    <Link
                        href="/fipa-joven"
                        onClick={() => setIsOpen(false)}
                        className="mt-4 p-6 bg-slate-900 text-sky-400 rounded-3xl font-black text-center text-xl uppercase tracking-widest shadow-2xl border-b-4 border-slate-700"
                    >
                        Fipa Joven
                    </Link>
                    <Link
                        href="/login"
                        onClick={() => setIsOpen(false)}
                        className="p-6 bg-sky-500 text-white rounded-3xl font-black text-center text-xl uppercase tracking-widest shadow-2xl border-b-4 border-sky-700"
                    >
                        Portal Afiliados
                    </Link>
                </nav>
            </div>
        </header>
    );
}
