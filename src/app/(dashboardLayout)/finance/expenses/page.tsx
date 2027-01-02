import { SectionPage } from "@/components/shared/SectionPage";
import { backMarginService } from "@/services/back-margin.service";

export default async function Page() {
    const result = await backMarginService.getTopSheet();
    return (
        <SectionPage
            title="Expense Approvals"
            description="View, filter and export the data below."
            result={result}
        />
    );
}
