import { GenericForm } from "@/components/shared/GenericForm";
import { SectionPage } from "@/components/shared/SectionPage";
import { pointOptions, shipmentSkuOptions } from "@/lib/server-options";
import { apiFetch } from "@/services/api.service";
import { todayIso } from "@/lib/format";

export default async function Page() {
    const [points, skus, result] = await Promise.all([
        pointOptions(),
        shipmentSkuOptions(),
        apiFetch("/qc/data-entry"),
    ]);
    return (
        <SectionPage
            title="QC Data Entry"
            description="QC data entry ও list।"
            csvFileName="qc-data-entry.csv"
            result={result}
        >
            <GenericForm
                title="QC Data Entry Entry"
                endpoint="/qc/data-entry"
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
