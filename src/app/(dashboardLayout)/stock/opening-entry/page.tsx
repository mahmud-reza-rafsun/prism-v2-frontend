import { PageHeader } from "@/components/shared/PageHeader";
import { SectionPage } from "@/components/shared/SectionPage";
import { SkuQuantityGrid } from "@/components/modules/stock/SkuQuantityGrid";
import { pointOptions, shipmentSkuRows } from "@/lib/server-options";
import { stockService } from "@/services/stock.service";

export default async function Page() {
    const [points, skus, result] = await Promise.all([
        pointOptions(),
        shipmentSkuRows(),
        stockService.getStock(),
    ]);
    return (
        <div className="space-y-6 p-4 lg:p-0">
            <PageHeader
                title="Point Opening Entry"
                description="Point-এর opening stock SKU-wise entry দাও।"
            />
            <SkuQuantityGrid
                title="Opening Stock Entry"
                endpoint="/stock"
                points={points}
                skus={skus}
                quantityLabel="Opening Quantity (TH)"
                extraPayload={{ type: "OPENING" }}
                submitLabel="Save Opening Entry"
            />
            <SectionPage title="Current Stock" csvFileName="opening-stock.csv" result={result} showMetrics={false} />
        </div>
    );
}
