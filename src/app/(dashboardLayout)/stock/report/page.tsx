import { FilterBar } from "@/components/shared/FilterBar";
import { SectionPage } from "@/components/shared/SectionPage";
import { pointOptions } from "@/lib/server-options";
import { stockService } from "@/services/stock.service";

export default async function Page({
    searchParams,
}: {
    searchParams: Promise<Record<string, string | undefined>>;
}) {
    const params = await searchParams;
    const [result, points] = await Promise.all([
        stockService.getStock({
            distributionPointId: params.distributionPointId,
            date: params.date,
        }),
        pointOptions(),
    ]);
    return (
        <SectionPage
            title="Stock Management Report"
            description="Point আর date অনুযায়ী stock অবস্থা।"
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
        </SectionPage>
    );
}
