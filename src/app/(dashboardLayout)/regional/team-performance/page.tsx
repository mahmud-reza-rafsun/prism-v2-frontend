import { SectionPage } from "@/components/shared/SectionPage";
import { usersService } from "@/services/users.service";

export default async function Page() {
    const result = await usersService.getUsers();
    return (
        <SectionPage
            title="Team Performance"
            description="View, filter and export the data below."
            result={result}
        />
    );
}
