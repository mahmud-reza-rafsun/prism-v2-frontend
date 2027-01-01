import { SectionPage } from "@/components/shared/SectionPage";
import { dashboardService } from "@/services/dashboard.service";

export default async function Page() {
    const result = await dashboardService.getSummary();
    return (
        <SectionPage
            title="QC Summary"
            description="Dashboard summary দিয়ে QC অবস্থা।"
            result={result}
        />
    );
}
