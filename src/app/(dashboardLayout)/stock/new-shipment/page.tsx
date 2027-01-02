import { PageHeader } from "@/components/shared/PageHeader";
import { SectionPage } from "@/components/shared/SectionPage";
import { SkuQuantityGrid } from "@/components/modules/stock/SkuQuantityGrid";
import { pointOptions, shipmentSkuRows } from "@/lib/server-options";
import { shipmentService } from "@/services/shipment.service";

export default async function Page() {
    const [points, skus, result] = await Promise.all([
        pointOptions(),
        shipmentSkuRows(),
        shipmentService.getNewShipments(),
    ]);
    return (
        <div className="space-y-6 p-4 lg:p-0">
            <PageHeader
                title="New Shipment"
                description="View, filter and export the data below."
            />
            <SkuQuantityGrid
                title="New Shipment Entry"
                endpoint="/new-shipment"
                points={points}
                skus={skus}
                quantityLabel="Shipment Quantity (TH)"
                readOnlyColumns={[
                    { field: "onHandStock", label: "On Hand Stock (TH)" },
                ]}
                notice="Notice: Shipment entry must be made on the same day. Past-date entry is locked; only CX Admin / Super Admin can unlock it, others can send an Unlock Request."
                submitLabel="Save Shipment"
            />
            <SectionPage
                title="Recent Shipments"
                csvFileName="new-shipments.csv"
                result={result}
                showMetrics={false}
            />
        </div>
    );
}
