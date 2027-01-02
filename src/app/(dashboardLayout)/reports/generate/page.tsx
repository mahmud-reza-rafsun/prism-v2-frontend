import { PageHeader } from "@/components/shared/PageHeader";
import { ReportGenerate } from "@/components/modules/reports/ReportDownload";

export default function Page() {
    return (
        <div className="space-y-6 p-4 lg:p-0">
            <PageHeader
                title="Report Generate"
                description="View, filter and export the data below."
            />
            <ReportGenerate />
        </div>
    );
}
