import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { KeyRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function RecuperarPage() {
    return (
        <div className="min-h-screen flex flex-col font-sans bg-background">
            <Navbar />
            <main className="flex-1 flex items-center justify-center p-8">
                <div className="w-full max-w-md space-y-8 bg-card p-10 rounded-[2.5rem] border border-border shadow-xl">
                    <div className="text-center space-y-4">
                        <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center text-primary mx-auto">
                            <KeyRound className="w-8 h-8" />
                        </div>
                        <h1 className="text-3xl font-bold text-primary tracking-tight">Recuperar Contraseña</h1>
                        <p className="text-muted-foreground">
                            Le enviaremos un correo con las instrucciones para restablecer su clave institucional.
                        </p>
                    </div>

                    <form className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-primary/80 ml-1">Correo Electrónico</label>
                            <Input type="email" placeholder="su-email@ejemplo.com" />
                        </div>
                        <Button size="lg" className="w-full h-12 rounded-full font-bold bg-primary hover:bg-primary/95 shadow-lg shadow-primary/20">
                            Enviar Instrucciones
                        </Button>
                    </form>

                    <div className="text-center pt-4">
                        <a href="/login" className="text-sm font-bold text-primary hover:underline">
                            Volver al inicio de sesión
                        </a>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
