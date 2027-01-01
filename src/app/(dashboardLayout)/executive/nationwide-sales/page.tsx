import { SectionPage } from "@/components/shared/SectionPage";
import { reportsService } from "@/services/reports.service";

export default async function Page() {
    const result = await reportsService.getSss();
    return (
        <SectionPage
            title="Nationwide Sales"
            description="দেশজুড়ে SSS sales data।" csvFileName="nationwide-sales.csv"
            result={result}
        />
    );
}
