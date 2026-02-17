"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send, CheckCircle2 } from "lucide-react";

export function ContactForm() {
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            setSubmitted(true);
        }, 1500);
    };

    if (submitted) {
        return (
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 text-center space-y-4 animate-in fade-in zoom-in duration-500">
                <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="text-2xl font-bold text-white">¡Mensaje Enviado!</h3>
                <p className="text-white/70">
                    Gracias por contactarnos. Responderemos a su consulta a la brevedad.
                </p>
                <Button
                    variant="outline"
                    className="rounded-full border-white/20 text-white hover:bg-white/10"
                    onClick={() => setSubmitted(false)}
                >
                    Enviar otro mensaje
                </Button>
            </div>
        );
    }

    return (
        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 animate-in fade-in slide-in-from-right-4 duration-700">
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-white/60 ml-1">Nombre Completo</label>
                    <Input
                        required
                        placeholder="Juan Pérez"
                        className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus-visible:ring-secondary"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-white/60 ml-1">Correo Electrónico</label>
                    <Input
                        required
                        type="email"
                        placeholder="juan@ejemplo.com"
                        className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus-visible:ring-secondary"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-white/60 ml-1">Su Mensaje</label>
                    <Textarea
                        required
                        placeholder="¿En qué podemos ayudarle?"
                        className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus-visible:ring-secondary min-h-[100px]"
                    />
                </div>
                <Button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-secondary text-primary hover:bg-secondary/90 font-bold rounded-full h-12 shadow-lg shadow-black/20"
                >
                    {loading ? "Enviando..." : (
                        <>
                            Enviar Consulta
                            <Send className="ml-2 w-4 h-4" />
                        </>
                    )}
                </Button>
            </form>
        </div>
    );
}
