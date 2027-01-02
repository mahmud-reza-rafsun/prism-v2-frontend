import { SectionPage } from "@/components/shared/SectionPage";
import { backMarginService } from "@/services/back-margin.service";

export default async function Page() {
    const result = await backMarginService.getTopSheet();
    return (
        <SectionPage
            title="Customer & Supplier Payments"
            description="Back margin payment data।"
            result={result}
        />
    );
}
