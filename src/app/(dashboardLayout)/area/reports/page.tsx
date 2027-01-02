import { SectionPage } from "@/components/shared/SectionPage";
import { reportsService } from "@/services/reports.service";

export default async function Page() {
    const result = await reportsService.getSss();
    return (
        <SectionPage
            title="Area Reports"
            description="View, filter and export the data below." csvFileName="area-reports.csv"
            result={result}
        />
    );
}
