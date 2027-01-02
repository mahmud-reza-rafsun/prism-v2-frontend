import { SectionPage } from "@/components/shared/SectionPage";
import { SalesPlanSkuControl } from "@/components/modules/sales-plan/SalesPlanSkuControl";
import { isBmRole } from "@/constants/Role";
import { pointOptions } from "@/lib/server-options";
import { salesPlanService } from "@/services/sales-plan.service";
import { userService } from "@/services/user.service";

export default async function Page() {
    const [points, result, session] = await Promise.all([
        pointOptions(),
        salesPlanService.getSalesPlans(),
        userService.getSession(),
    ]);
    const user = session?.data?.data || session?.data || null;
    return (
        <SectionPage
            title="Sales Plan — SKU On/Off"
            description="Point onujayi source (Shipment / Shipment Order / SSS / Route Wise STT / Route Wise STT Memo) select kore SKU on/off koro. Off SKU oi source-er entry/report-e asbe na."
            csvFileName="sales-plan.csv"
            result={result}
        >
            <SalesPlanSkuControl points={points} canEdit={isBmRole(user?.role ?? null)} />
        </SectionPage>
    );
}
