import { PageHeader } from "@/components/shared/PageHeader";
import { SectionPage } from "@/components/shared/SectionPage";
import { SkuQuantityGrid } from "@/components/modules/stock/SkuQuantityGrid";
import { pointOptions, shipmentSkuRows } from "@/lib/server-options";
import { stockService } from "@/services/stock.service";

export default async function Page() {
    const [points, skus, result] = await Promise.all([
        pointOptions(),
        shipmentSkuRows(),
        stockService.getOwnPoint(),
    ]);
    return (
        <div className="space-y-6 p-4 lg:p-0">
            <PageHeader
                title="Own Point Distribution"
                description="নিজের point-এর stock distribution entry।"
            />
            <SkuQuantityGrid
                title="Own Point Distribution Entry"
                endpoint="/stock/own-point"
                points={points}
                skus={skus}
                quantityLabel="Distribution Quantity"
                readOnlyColumns={[
                    { field: "onHandStock", label: "On Hand Stock" },
                    { field: "transferableStock", label: "Transferable Stock" },
                ]}
                showAmount
                submitLabel="Save Distribution"
            />
            <SectionPage title="Distribution List" csvFileName="own-distribution.csv" result={result} showMetrics={false} />
        </div>
    );
}
