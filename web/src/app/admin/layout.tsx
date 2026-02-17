import { AdminSidebar } from "@/components/admin/sidebar";

export default function AdminLayout({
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
            <AdminSidebar />
            <main className="flex-1 flex flex-col">
                {/* Admin Top Bar */}
                <header className="h-14 border-b border-slate-200 bg-white px-8 flex items-center justify-between sticky top-0 z-40">
                    <div className="flex items-center gap-2 lg:hidden">
                        <span className="font-black text-xs tracking-widest text-[#0F172A] uppercase">Administración Central</span>
                    </div>

                    <div className="flex items-center gap-6 ml-auto">
                        <div className="h-4 w-px bg-slate-200 hidden sm:block"></div>
                        <div className="flex items-center gap-3">
                            <div className="text-right hidden sm:block leading-none">
                                <p className="text-sm font-bold text-slate-900">Admin General</p>
                                <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mt-0.5">Nivel Master</p>
                            </div>
                            <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 border border-slate-200">
                                AG
                            </div>
                        </div>
                    </div>
                </header>

                <div className="p-8 lg:p-12 max-w-[1600px]">
                    {children}
                </div>
            </main>
        </div>
    );
}
