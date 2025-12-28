import { AppSidebar, MobileSidebar } from "@/components/app-sidebar";

export default function MainLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex h-screen overflow-hidden bg-background">
            <div className="hidden md:block w-72 flex-shrink-0 border-r">
                <AppSidebar className="h-full border-none" />
            </div>
            <div className="flex-1 flex flex-col h-full overflow-hidden">
                <header className="flex items-center p-4 border-b md:hidden bg-background sticky top-0 z-10">
                    <MobileSidebar />
                    <span className="font-bold ml-4 text-lg">DigiNotes</span>
                </header>
                <main className="flex-1 overflow-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}
