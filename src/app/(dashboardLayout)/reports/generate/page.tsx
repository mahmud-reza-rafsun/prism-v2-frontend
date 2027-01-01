import { PageHeader } from "@/components/shared/PageHeader";
import { ReportGenerate } from "@/components/modules/reports/ReportDownload";

export default function Page() {
    return (
        <div className="space-y-6 p-4 lg:p-0">
            <PageHeader
                title="Report Generate"
                description="STT report date দিয়ে, ADS report date range দিয়ে আলাদা download।"
            />
            <ReportGenerate />
        </div>
    );
}
