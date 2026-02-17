"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ShieldCheck, ArrowLeft, Lock, Mail, AlertCircle, Terminal, Church, ArrowUpRight } from "lucide-react";

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        setError("");
        setLoading(true);

        // Mock authentication logic
        setTimeout(() => {
            setLoading(false);
            if (email === "pastor@fipa.com" && password === "pastor123") {
                router.push("/portal");
            } else if (email === "admin@fipa.com" && password === "admin123") {
                router.push("/admin");
            } else {
                setError("Credenciales inválidas. Use las de prueba.");
            }
        }, 1000);
    };

    const useDemo = (role: 'pastor' | 'admin') => {
        if (role === 'pastor') {
            setEmail("pastor@fipa.com");
            setPassword("pastor123");
        } else {
            setEmail("admin@fipa.com");
            setPassword("admin123");
        }
    };

    return (
        <div className="min-h-screen relative flex items-center justify-center font-sans selection:bg-sky-500 selection:text-white p-4 md:p-8 overflow-hidden">

            {/* National Background Layer */}
            <div className="fixed inset-0 -z-10">
                <div className="absolute inset-0 bg-slate-900/40 z-10"></div>
                <Image
                    src="/fondo-argentina.webp"
                    alt="Fondo Nacional"
                    fill
                    className="object-cover grayscale mix-blend-overlay opacity-40 rotate-1 transform scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-sky-900/80 to-transparent"></div>
            </div>

            <div className="w-full max-w-5xl grid lg:grid-cols-2 bg-white/5 backdrop-blur-3xl rounded-[4rem] border border-white/10 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] overflow-hidden animate-in zoom-in-95 duration-700">

                {/* Visual Side (Identity) */}
                <div className="relative hidden lg:flex flex-col justify-between p-16 text-white overflow-hidden border-r border-white/5">
                    <div className="absolute inset-0 bg-sky-950/20 backdrop-blur-sm -z-10"></div>

                    <div className="relative z-10">
                        <Link href="/" className="flex items-center gap-4 w-fit group">
                            <div className="relative w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl p-2 shadow-xl border border-white/10 group-hover:scale-105 transition-transform">
                                <Image
                                    src="/logo.png"
                                    alt="FIPA Logo"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <div>
                                <span className="block text-3xl font-black tracking-tighter italic leading-none">FIPA <span className="text-sky-400">2.0</span></span>
                                <span className="block text-[10px] uppercase tracking-[0.3em] font-black text-sky-200/60 mt-1">Plataforma Federal</span>
                            </div>
                        </Link>
                    </div>

                    <div className="relative z-10 space-y-8">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/20 border border-sky-400/20 text-[10px] font-black uppercase tracking-[0.2em] text-sky-400">
                            <ShieldCheck className="w-3.5 h-3.5" />
                            Seguridad Institucional
                        </div>
                        <h2 className="text-5xl font-black leading-tight tracking-tight italic">
                            Acceso al <br />
                            <span className="text-sky-400 drop-shadow-sm">Portal Federal</span>
                        </h2>
                        <p className="text-lg text-slate-300 max-w-sm font-medium leading-relaxed font-sans">
                            La herramienta central para la gestión ministerial y administrativa de la Federación.
                        </p>
                    </div>

                    <div className="relative z-10 pt-10 border-t border-white/10 flex items-center justify-between">
                        <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
                            <span>Soporte 24/7</span>
                            <span>Privacidad</span>
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-sky-500/50 italic">FIPA Argentina</span>
                    </div>
                </div>

                {/* Form Side */}
                <div className="flex flex-col p-8 md:p-16 bg-white shadow-2xl relative">
                    {/* Desktop Back Button */}
                    <Link href="/" className="absolute top-8 right-8 hidden lg:flex">
                        <Button variant="ghost" className="gap-2 text-slate-400 hover:text-sky-600 hover:bg-sky-50 font-black uppercase tracking-widest text-xs rounded-xl">
                            <ArrowLeft className="w-4 h-4" /> Volver
                        </Button>
                    </Link>

                    <div className="w-full max-w-sm mx-auto space-y-10 my-auto">
                        <div className="space-y-3">
                            <div className="w-16 h-1 bg-sky-600 rounded-full"></div>
                            <h1 className="text-4xl font-black text-slate-900 tracking-tighter italic">Ingresar</h1>
                            <p className="text-slate-500 font-bold text-sm font-sans">
                                Complete sus datos para acceder al sistema.
                            </p>
                        </div>

                        {/* Demo Access */}
                        <div className="grid grid-cols-2 gap-4">
                            <button
                                onClick={() => useDemo('pastor')}
                                className="flex flex-col items-center gap-3 p-4 rounded-3xl bg-slate-50 border border-slate-100 hover:border-sky-200 hover:bg-sky-50 group transition-all"
                            >
                                <div className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-sky-600 transition-colors">
                                    <Church className="w-5 h-5" />
                                </div>
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-600">Soy Pastor</span>
                            </button>
                            <button
                                onClick={() => useDemo('admin')}
                                className="flex flex-col items-center gap-3 p-4 rounded-3xl bg-slate-50 border border-slate-100 hover:border-slate-800 hover:bg-slate-900 group transition-all"
                            >
                                <div className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-white group-hover:bg-slate-800 transition-all">
                                    <ShieldCheck className="w-5 h-5" />
                                </div>
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-600 group-hover:text-white transition-colors">Soy Admin</span>
                            </button>
                        </div>

                        <form onSubmit={handleLogin} className="space-y-6">
                            <div className="space-y-5">
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">E-mail</label>
                                    <Input
                                        type="email"
                                        required
                                        placeholder="pastor@fipa.com"
                                        className="h-14 bg-slate-50 border-slate-100 rounded-2xl focus:ring-4 focus:ring-sky-500/10 focus:border-sky-500 transition-all font-bold px-6"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between ml-1">
                                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Contraseña</label>
                                    </div>
                                    <Input
                                        type="password"
                                        required
                                        placeholder="••••••••"
                                        className="h-14 bg-slate-50 border-slate-100 rounded-2xl focus:ring-4 focus:ring-sky-500/10 focus:border-sky-500 transition-all font-bold px-6"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                </div>
                            </div>

                            {error && (
                                <div className="p-4 rounded-2xl bg-rose-50 border border-rose-100 text-rose-600 text-xs font-bold animate-in fade-in">
                                    {error}
                                </div>
                            )}

                            <Button
                                type="submit"
                                disabled={loading}
                                className="w-full h-16 rounded-[2rem] bg-slate-900 text-white hover:bg-sky-600 shadow-2xl shadow-slate-900/20 font-black text-sm uppercase tracking-[0.2em] transition-all active:scale-95 group"
                            >
                                {loading ? "Conectando..." : (
                                    <span className="flex items-center gap-3">
                                        Entrar <ArrowUpRight className="w-5 h-5 mt-0.5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                    </span>
                                )}
                            </Button>
                        </form>

                        <div className="pt-6 text-center border-t border-slate-50">
                            <Link href="/afiliarse" className="text-[10px] font-black text-sky-600 uppercase tracking-[0.2em] hover:text-sky-800 transition-colors">
                                Iniciar Solicitud de Afiliación
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
