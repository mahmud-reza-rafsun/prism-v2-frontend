import { PageHeader } from "@/components/shared/PageHeader";
import { ReportGenerate } from "@/components/modules/reports/ReportDownload";

export default function Page() {
    return (
        <div className="space-y-6 p-4 lg:p-0">
            <PageHeader
                title="Report Download"
                description="STT আর ADS report CSV download।"
            />
            <ReportGenerate />
        </div>
    );
}
