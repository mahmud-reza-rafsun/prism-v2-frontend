import { SectionPage } from "@/components/shared/SectionPage";
import { salesPlanService } from "@/services/sales-plan.service";

export default async function Page() {
    const result = await salesPlanService.getSalesPlans();
    return (
        <SectionPage
            title="Budget Management"
            description="Sales plan অনুযায়ী budget view।"
            result={result}
        />
    );
}
