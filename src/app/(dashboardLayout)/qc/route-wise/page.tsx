import { SectionPage } from "@/components/shared/SectionPage";
import { reportsService } from "@/services/reports.service";

export default async function Page() {
    const result = await reportsService.getRouteWiseStt();
    return (
        <SectionPage
            title="Route Wise QC Report"
            description="Route-wise STT দিয়ে QC view।" csvFileName="qc-route-wise.csv"
            result={result}
        />
    );
}
