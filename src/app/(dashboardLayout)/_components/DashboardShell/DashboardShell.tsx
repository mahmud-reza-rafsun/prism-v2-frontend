"use client";

import { AppSidebar } from "@/components/layout/Sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

interface DashboardShellProps {
    userRole?: string | null;
    children: React.ReactNode;
}

export default function DashboardShell({
    userRole,
    children,
}: DashboardShellProps) {
    return (
        <SidebarProvider defaultOpen={true}>
            <div className="flex min-h-screen w-full bg-background">
                <AppSidebar userRole={userRole} />

                <main className="flex-1 flex flex-col min-w-0">
                    <header className="h-16 border-b border-border flex items-center justify-between px-6 bg-card sticky top-0 z-30">
                        <SidebarTrigger className="cursor-pointer" />
                    </header>

                    <div className="flex-1 p-0 lg:p-10">{children}</div>
                </main>
            </div>
        </SidebarProvider>
    );
}
