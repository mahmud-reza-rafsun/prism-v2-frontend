import { SectionPage } from "@/components/shared/SectionPage";
import { reportsService } from "@/services/reports.service";

export default async function Page() {
    const result = await reportsService.getSss();
    return (
        <SectionPage
            title="Audit & Tax Management"
            description="Audit সংক্রান্ত report data।"
            result={result}
        />
    );
}
