import { FilterBar } from "@/components/shared/FilterBar";
import { GenericForm } from "@/components/shared/GenericForm";
import { SectionPage } from "@/components/shared/SectionPage";
import { todayIso } from "@/lib/format";
import { pointOptions, shipmentSkuOptions } from "@/lib/server-options";
import { apiFetch, queryString } from "@/services/api.service";

export default async function Page({
    searchParams,
}: {
    searchParams: Promise<Record<string, string | undefined>>;
}) {
    const params = await searchParams;
    const [points, skus, result] = await Promise.all([
        pointOptions(),
        shipmentSkuOptions(),
        apiFetch(
            `/qc/destruction${queryString({
                date: params.date,
                pointId: params.pointId,
                distributionPointId: params.pointId,
                from: params.from,
                to: params.to,
            })}`
        ),
    ]);
    return (
        <SectionPage
            title="QC Destruction Report"
            description="QC destruction entry ও report — date/point filter।"
            csvFileName="qc-destruction.csv"
            result={result}
        >
            <FilterBar
                values={params}
                fields={[
                    { name: "date", label: "Date", type: "date" },
                    { name: "from", label: "From", type: "date" },
                    { name: "to", label: "To", type: "date" },
                    {
                        name: "pointId",
                        label: "Distribution Point",
                        type: "select",
                        options: points,
                    },
                ]}
            />
            <GenericForm
                title="QC Destruction Entry"
                endpoint="/qc/destruction"
                submitLabel="Save"
                fields={[
                    {
                        name: "distributionPointId",
                        label: "Distribution Point",
                        type: "select",
                        options: points,
                        required: true,
                    },
                    {
                        name: "date",
                        label: "Date",
                        type: "date",
                        defaultValue: todayIso(),
                        required: true,
                    },
                    {
                        name: "skuId",
                        label: "SKU",
                        type: "select",
                        options: skus,
                    },
                    { name: "quantity", label: "Quantity (TH)", type: "number", step: "any" },
                    { name: "remarks", label: "Remarks", type: "textarea" },
                ]}
            />
        </SectionPage>
    );
}
