import { GenericForm } from "@/components/shared/GenericForm";
import { SectionPage } from "@/components/shared/SectionPage";
import { pointOptions, sttSkuOptions } from "@/lib/server-options";
import { salesPlanService } from "@/services/sales-plan.service";

export default async function Page() {
    const [points, skus, result] = await Promise.all([
        pointOptions(),
        sttSkuOptions(),
        salesPlanService.getSalesPlans(),
    ]);
    return (
        <SectionPage
            title="Sales Plan Entry"
            description="Point আর SKU অনুযায়ী monthly sales plan entry দাও।"
            csvFileName="sales-plan.csv"
            result={result}
        >
            <GenericForm
                title="Sales Plan Entry"
                endpoint="/sales-plan"
                submitLabel="Save Plan"
                fields={[
                    {
                        name: "distributionPointId",
                        label: "Distribution Point",
                        type: "select",
                        options: points,
                        required: true,
                    },
                    { name: "month", label: "Month", type: "month", required: true },
                    {
                        name: "skuId",
                        label: "SKU",
                        type: "select",
                        options: skus,
                    },
                    {
                        name: "targetQuantity",
                        label: "Target Quantity (TH)",
                        type: "number",
                        step: "any",
                        required: true,
                    },
                    {
                        name: "targetValue",
                        label: "Target Value",
                        type: "number",
                        step: "any",
                    },
                ]}
            />
        </SectionPage>
    );
}
