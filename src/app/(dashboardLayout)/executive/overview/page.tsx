import { SectionPage } from "@/components/shared/SectionPage";
import { dashboardService } from "@/services/dashboard.service";

export default async function Page() {
    const result = await dashboardService.getSummary();
    return (
        <SectionPage
            title="Company Overview"
            description="সারা দেশের sales, stock আর performance এক নজরে।"
            result={result}
        />
    );
}
