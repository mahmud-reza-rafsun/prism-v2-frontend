import { GenericForm } from "@/components/shared/GenericForm";
import { SectionPage } from "@/components/shared/SectionPage";
import { pointOptions, shipmentSkuOptions } from "@/lib/server-options";
import { apiFetch } from "@/services/api.service";
import { todayIso } from "@/lib/format";

export default async function Page() {
    const [points, skus, result] = await Promise.all([
        pointOptions(),
        shipmentSkuOptions(),
        apiFetch("/qc/destruction"),
    ]);
    return (
        <SectionPage
            title="QC Destruction Report"
            description="QC destruction entry ও report।"
            csvFileName="qc-destruction.csv"
            result={result}
        >
            <GenericForm
                title="QC Destruction Report Entry"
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
