import { SectionPage } from "@/components/shared/SectionPage";
import { reportsService } from "@/services/reports.service";

export default async function Page() {
    const result = await reportsService.getSss();
    return (
        <SectionPage
            title="Sales & Stock QC"
            description="SSS data দিয়ে sales ও stock QC।" csvFileName="qc-sales-stock.csv"
            result={result}
        />
    );
}
