import { SectionPage } from "@/components/shared/SectionPage";
import { usersService } from "@/services/users.service";

export default async function Page() {
    const result = await usersService.getMe();
    return (
        <SectionPage
            title="Attendance & Expenses"
            description="View, filter and export the data below."
            result={result}
        />
    );
}
