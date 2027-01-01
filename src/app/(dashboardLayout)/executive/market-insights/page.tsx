import { SectionPage } from "@/components/shared/SectionPage";
import { reportsService } from "@/services/reports.service";

export default async function Page() {
    const result = await reportsService.getByOutlet();
    return (
        <SectionPage
            title="Market Insights"
            description="Outlet-wise market data।" csvFileName="market-insights.csv"
            result={result}
        />
    );
}
