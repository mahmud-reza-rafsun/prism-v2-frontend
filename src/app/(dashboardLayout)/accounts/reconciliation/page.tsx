import { SectionPage } from "@/components/shared/SectionPage";
import { reportsService } from "@/services/reports.service";

export default async function Page() {
    const result = await reportsService.getDsRrs();
    return (
        <SectionPage
            title="Bank Reconciliation"
            description="View, filter and export the data below."
            result={result}
        />
    );
}
