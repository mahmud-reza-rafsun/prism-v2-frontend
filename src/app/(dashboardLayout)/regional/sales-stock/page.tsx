import { SectionPage } from "@/components/shared/SectionPage";
import { reportsService } from "@/services/reports.service";

export default async function Page() {
    const result = await reportsService.getSss();
    return (
        <SectionPage
            title="Regional Sales & Stock"
            description="View, filter and export the data below." csvFileName="regional-sales-stock.csv"
            result={result}
        />
    );
}
