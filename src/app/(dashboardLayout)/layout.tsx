import { userService } from "@/services/user.service";
import DashboardShell from "./_components/DashboardShell/DashboardShell";
import { Roles } from "@/constants/Role";

export default async function DashboardLayout({
    admin,
    member,
}: {
    admin: React.ReactNode;
    member: React.ReactNode;
}) {
    const session = await userService.getSession();

    // 🔍 VS Code-এর Terminal-এ এই লগগুলো খেয়াল করুন:
    console.log("Full Session Object:", JSON.stringify(session, null, 2));

    // ব্যাকএন্ড রেসপন্স অনুযায়ী ডাটা ডিক্লেয়ারেশন:
    // ব্যাকএন্ডে { success: true, data: user } থাকলে session?.data?.data কাজ করবে।
    // ব্যাকএন্ডে সরাসরি user থাকলে session?.data কাজ করবে।
    const user = session?.data?.data || session?.data || null;
    const userRole = user?.role || null;

    console.log("Extracted User:", user);
    console.log("Extracted Role:", userRole);

    return (
        <div className="min-h-screen">
            <DashboardShell userRole={userRole}>
                {userRole === Roles.admin ? admin : member}
            </DashboardShell>
        </div>
    );
}
