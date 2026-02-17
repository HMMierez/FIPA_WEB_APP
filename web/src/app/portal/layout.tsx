import { Sidebar } from "@/components/portal/sidebar";

export default function PortalLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen font-sans relative overflow-hidden">
            {/* National Theme Background */}
            <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
                <div className="absolute inset-0 bg-slate-50 opacity-90"></div>
                <div
                    className="absolute inset-0 opacity-[0.07] grayscale mix-blend-multiply"
                    style={{
                        backgroundImage: 'url("/fondo-argentina.webp")',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                    }}
                ></div>
            </div>
            <Sidebar />
            <main className="flex-1 flex flex-col min-h-screen overflow-x-hidden">
                {/* Top Header Bar (Optional, can add user info here) */}
                <header className="h-16 border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-30 px-6 flex items-center justify-between lg:justify-end">
                    <div className="flex items-center gap-4 lg:hidden">
                        <span className="font-bold text-primary">FIPA Portal</span>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex flex-col items-end mr-2 hidden sm:flex">
                            <span className="text-sm font-bold text-slate-900 leading-none">Pastor Demo</span>
                            <span className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">Afiliado Activo</span>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold border border-primary/20">
                            PD
                        </div>
                    </div>
                </header>

                {/* Dynamic Content */}
                <div className="flex-1 p-6 md:p-8 lg:p-12">
                    {children}
                </div>

                {/* Internal Footer */}
                <footer className="p-6 text-center text-xs text-slate-400 border-t border-slate-100 mt-auto">
                    &copy; {new Date().getFullYear()} Plataforma Federal FIPA 2.0 • Sistema de Gestión Ministerial
                </footer>
            </main>
        </div>
    );
}
