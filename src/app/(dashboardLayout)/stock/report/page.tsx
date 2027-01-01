import { DataTable } from "@/components/shared/DataTable";
import { FilterBar } from "@/components/shared/FilterBar";
import { SectionPage } from "@/components/shared/SectionPage";
import { pointOptions } from "@/lib/server-options";
import { rowsFrom } from "@/lib/format";
import { stockService } from "@/services/stock.service";

export default async function Page({
    searchParams,
}: {
    searchParams: Promise<Record<string, string | undefined>>;
}) {
    const params = await searchParams;
    const [result, transfers, points] = await Promise.all([
        stockService.getStock({
            distributionPointId: params.distributionPointId,
            date: params.date,
        }),
        stockService.getTransferReport({
            distributionPointId: params.distributionPointId,
            from: params.date,
            to: params.date,
        }),
        pointOptions(),
    ]);
    const transferRows = rowsFrom(transfers.data);
    return (
        <SectionPage
            title="Stock Management Report"
            description="Point আর date অনুযায়ী stock অবস্থা। Transfer report-এ Transfer Point (sender) আর Receiver Point-এর নামসহ দেখাবে।"
            csvFileName="stock-report.csv"
            result={result}
        >
            <FilterBar
                values={params}
                fields={[
                    { name: "date", label: "Date", type: "date" },
                    {
                        name: "distributionPointId",
                        label: "Distribution Point",
                        type: "select",
                        options: points,
                    },
                ]}
            />
            <div className="space-y-3">
                <h2 className="text-base font-semibold">
                    Stock Transfer Report — Transfer Point → Receiver Point
                </h2>
                <DataTable
                    rows={transferRows}
                    columns={[
                        "date",
                        "transferPoint",
                        "receiverPoint",
                        "sttSkuName",
                        "amount",
                    ]}
                    csvFileName="stock-transfer-report.csv"
                    emptyMessage="Kono transfer nai."
                />
            </div>
        </SectionPage>
    );
}
