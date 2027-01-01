import { SectionPage } from "@/components/shared/SectionPage";
import { reportsService } from "@/services/reports.service";

export default async function Page() {
    const result = await reportsService.getSss();
    return (
        <SectionPage
            title="QC Report (Market & Warehouse)"
            description="Market ও warehouse QC report।" csvFileName="qc-market-warehouse.csv"
            result={result}
        />
    );
}
