import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { UserPlus, ClipboardCheck, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AfiliarsePage() {
    return (
        <div className="min-h-screen flex flex-col font-sans">
            <Navbar />
            <main className="flex-1">
                <section className="bg-primary text-primary-foreground py-20">
                    <div className="container px-4 mx-auto text-center">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">Solicitud de Afiliación</h1>
                        <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
                            Inicie su proceso para formar parte de la Federación de Iglesias Pentecostales Autónomas.
                        </p>
                    </div>
                </section>

                <section className="py-24 container px-4 mx-auto max-w-4xl text-center">
                    <div className="grid md:grid-cols-3 gap-8 mb-16">
                        <div className="space-y-4">
                            <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center text-primary mx-auto">
                                <ClipboardCheck className="w-8 h-8" />
                            </div>
                            <h3 className="font-bold text-lg">1. Requisitos</h3>
                            <p className="text-sm text-muted-foreground">Complete su información personal y ministerial.</p>
                        </div>
                        <div className="space-y-4">
                            <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center text-primary mx-auto">
                                <UserPlus className="w-8 h-8" />
                            </div>
                            <h3 className="font-bold text-lg">2. Documentación</h3>
                            <p className="text-sm text-muted-foreground">Suba los documentos certificados requeridos.</p>
                        </div>
                        <div className="space-y-4">
                            <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center text-primary mx-auto">
                                <Clock className="w-8 h-8" />
                            </div>
                            <h3 className="font-bold text-lg">3. Aprobación</h3>
                            <p className="text-sm text-muted-foreground">Analizamos su solicitud en un plazo de 15 días.</p>
                        </div>
                    </div>

                    <div className="p-12 rounded-[3rem] border-2 border-dashed border-border bg-muted/30">
                        <h2 className="text-2xl font-bold text-primary mb-4">Próximamente Formulario Digital</h2>
                        <p className="text-muted-foreground mb-8">
                            Estamos digitalizando el proceso de afiliación. Por el momento, descargue el formulario PDF y envíelo a nuestro correo.
                        </p>
                        <Button size="lg" className="rounded-full px-12 h-14 bg-primary hover:bg-primary/95 font-bold shadow-xl shadow-primary/20">
                            Descargar Formulario PDF
                        </Button>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
