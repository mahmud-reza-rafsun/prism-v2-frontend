import { SectionPage } from "@/components/shared/SectionPage";
import { reportsService } from "@/services/reports.service";

export default async function Page() {
    const result = await reportsService.getSss();
    return (
        <SectionPage
            title="Nationwide Sales"
            description="View, filter and export the data below." csvFileName="nationwide-sales.csv"
            result={result}
        />
    );
}
