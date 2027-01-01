import { userService } from "@/services/user.service";
import DashboardShell from "./_components/DashboardShell/DashboardShell";

export default async function DashboardLayout({
    children,
    superAdmin,
}: {
    children: React.ReactNode;
    superAdmin: React.ReactNode;
}) {
    const session = await userService.getSession();

    // ব্যাকএন্ডে { success: true, data: user } থাকলে session?.data?.data,
    // সরাসরি user থাকলে session?.data কাজ করবে।
    const user = session?.data?.data || session?.data || null;
    const userRole = user?.role || null;

    return (
        <div className="min-h-screen">
            <DashboardShell userRole={userRole}>
                {/* সাধারণ page (children) সব role-এর জন্য; @superAdmin slot অক্ষত আছে */}
                {children ?? superAdmin}
            </DashboardShell>
        </div>
    );
}
