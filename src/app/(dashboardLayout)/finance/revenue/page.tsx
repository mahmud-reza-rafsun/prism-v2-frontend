import { SectionPage } from "@/components/shared/SectionPage";
import { reportsService } from "@/services/reports.service";

export default async function Page() {
    const result = await reportsService.getSss();
    return (
        <SectionPage
            title="Revenue & Cashflow"
            description="SSS data থেকে revenue view।" csvFileName="revenue.csv"
            result={result}
        />
    );
}
