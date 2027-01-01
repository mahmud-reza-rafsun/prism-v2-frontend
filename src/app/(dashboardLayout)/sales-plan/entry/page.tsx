import { SectionPage } from "@/components/shared/SectionPage";
import { SalesPlanSkuControl } from "@/components/modules/sales-plan/SalesPlanSkuControl";
import { pointOptions } from "@/lib/server-options";
import { salesPlanService } from "@/services/sales-plan.service";

export default async function Page() {
    const [points, result] = await Promise.all([
        pointOptions(),
        salesPlanService.getSalesPlans(),
    ]);
    return (
        <SectionPage
            title="Sales Plan — SKU On/Off"
            description="Point onujayi source (Shipment / SSS / Route Wise STT / Route Wise STT Memo) select kore SKU on/off koro. Off SKU oi source-er entry/report-e asbe na."
            csvFileName="sales-plan.csv"
            result={result}
        >
            <SalesPlanSkuControl points={points} />
        </SectionPage>
    );
}
