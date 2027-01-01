import { SectionPage } from "@/components/shared/SectionPage";
import { reportsService } from "@/services/reports.service";

export default async function Page() {
    const result = await reportsService.getDsRrs();
    return (
        <SectionPage
            title="Bank Reconciliation"
            description="DS RRS data দিয়ে reconciliation view।"
            result={result}
        />
    );
}
