import { SectionPage } from "@/components/shared/SectionPage";
import { reportsService } from "@/services/reports.service";

export default async function Page() {
    const result = await reportsService.getRouteWiseStt();
    return (
        <SectionPage
            title="Regional Analytics"
            description="Route-wise STT analytics।" csvFileName="regional-analytics.csv"
            result={result}
        />
    );
}
