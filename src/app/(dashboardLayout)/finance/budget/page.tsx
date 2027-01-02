import { SectionPage } from "@/components/shared/SectionPage";
import { salesPlanService } from "@/services/sales-plan.service";

export default async function Page() {
    const result = await salesPlanService.getSalesPlans();
    return (
        <SectionPage
            title="Budget Management"
            description="View, filter and export the data below."
            result={result}
        />
    );
}
