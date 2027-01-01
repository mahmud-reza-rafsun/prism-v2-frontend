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
                title="Add New IGT"
                description="এক point থেকে আরেক point-এ stock transfer (IGT) entry।"
            />
            <SkuQuantityGrid
                title="IGT Entry"
                endpoint="/stock/igt"
                points={points}
                skus={skus}
                quantityLabel="IGT Quantity (TH)"
                readOnlyColumns={[
                    { field: "onHandStock", label: "On Hand Stock (TH)" },
                ]}
                secondPointLabel="Receiving Point"
                submitLabel="Save IGT"
            />
            <SectionPage title="IGT List" csvFileName="igt-list.csv" result={result} showMetrics={false} />
        </div>
    );
}
