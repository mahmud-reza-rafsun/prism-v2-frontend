import { SectionPage } from "@/components/shared/SectionPage";
import { dashboardService } from "@/services/dashboard.service";

export default async function Page() {
    const result = await dashboardService.getSummary();
    return (
        <SectionPage
            title="Area Dashboard"
            description="Area-র summary।"
            result={result}
        />
    );
}
