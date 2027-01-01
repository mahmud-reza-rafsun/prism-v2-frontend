import { FilterBar } from "@/components/shared/FilterBar";
import { SectionPage } from "@/components/shared/SectionPage";
import { pointOptions } from "@/lib/server-options";
import { salesPlanService } from "@/services/sales-plan.service";

export default async function Page({
    searchParams,
}: {
    searchParams: Promise<Record<string, string | undefined>>;
}) {
    const params = await searchParams;
    const [result, points] = await Promise.all([
        salesPlanService.getSalesPlans({
            distributionPointId: params.distributionPointId,
            month: params.month,
        }),
        pointOptions(),
    ]);
    return (
        <SectionPage
            title="Sales Plans List"
            description="সব sales plan — point আর month দিয়ে filter করো।"
            csvFileName="sales-plans.csv"
            result={result}
        >
            <FilterBar
                values={params}
                fields={[
                    { name: "month", label: "Month", type: "month" },
                    {
                        name: "distributionPointId",
                        label: "Distribution Point",
                        type: "select",
                        options: points,
                    },
                ]}
            />
        </SectionPage>
    );
}
