import { PageHeader } from "@/components/shared/PageHeader";
import { SectionPage } from "@/components/shared/SectionPage";
import { SkuQuantityGrid } from "@/components/modules/stock/SkuQuantityGrid";
import { pointOptions, shipmentSkuRows } from "@/lib/server-options";
import { stockService } from "@/services/stock.service";

export default async function Page() {
    const [points, skus, result] = await Promise.all([
        pointOptions(),
        shipmentSkuRows(),
        stockService.getIgt(),
    ]);
    return (
        <div className="space-y-6 p-4 lg:p-0">
            <PageHeader
                title="Point to Point Distribution"
                description="এক point থেকে আরেক point-এ distribution entry।"
            />
            <SkuQuantityGrid
                title="Point to Point Distribution Entry"
                endpoint="/stock/igt"
                points={points}
                skus={skus}
                quantityLabel="Distribution Quantity"
                readOnlyColumns={[
                    { field: "onHandStock", label: "On Hand Stock" },
                    { field: "transferableStock", label: "Transferable Stock" },
                ]}
                showAmount
                secondPointLabel="To Point"
                extraPayload={{ type: "P2P" }}
                submitLabel="Save Distribution"
            />
            <SectionPage title="Distribution List" csvFileName="p2p-distribution.csv" result={result} showMetrics={false} />
        </div>
    );
}
