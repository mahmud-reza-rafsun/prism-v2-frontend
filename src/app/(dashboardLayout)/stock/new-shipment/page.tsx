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
                description="Date select করে SKU-wise shipment quantity (TH) entry দাও।"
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
                notice="Notice: Shipment entry একই দিনে দিতে হবে (same-day entry)। Date চলে গেলে entry lock হয়ে যাবে — unlock শুধু CX Admin / Super Admin করতে পারবে, অন্যরা Unlock Request পাঠাতে পারবে।"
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
