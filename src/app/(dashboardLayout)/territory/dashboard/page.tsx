import { SectionPage } from "@/components/shared/SectionPage";
import { dashboardService } from "@/services/dashboard.service";

export default async function Page() {
    const result = await dashboardService.getSummary();
    return (
        <SectionPage
            title="Territory Dashboard"
            description="View, filter and export the data below."
            result={result}
        />
    );
}
