import { GenericForm } from "@/components/shared/GenericForm";
import { SectionPage } from "@/components/shared/SectionPage";
import { pointOptions, shipmentSkuOptions } from "@/lib/server-options";
import { apiFetch } from "@/services/api.service";
import { todayIso } from "@/lib/format";

export default async function Page() {
    const [points, skus, result] = await Promise.all([
        pointOptions(),
        shipmentSkuOptions(),
        apiFetch("/qc/shipment-order"),
    ]);
    return (
        <SectionPage
            title="QC Shipment Order"
            description="QC shipment order entry ও list।"
            csvFileName="qc-shipment-order.csv"
            result={result}
        >
            <GenericForm
                title="QC Shipment Order Entry"
                endpoint="/qc/shipment-order"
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
