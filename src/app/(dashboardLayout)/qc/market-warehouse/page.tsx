import { FilterBar } from "@/components/shared/FilterBar";
import { SectionPage } from "@/components/shared/SectionPage";
import { pointOptions } from "@/lib/server-options";
import { reportsService } from "@/services/reports.service";

export default async function Page({
    searchParams,
}: {
    searchParams: Promise<Record<string, string | undefined>>;
}) {
    const params = await searchParams;
    const [points, result] = await Promise.all([
        pointOptions(),
        reportsService.getSss({
            date: params.date,
            fromDate: params.from,
            toDate: params.to,
            distributionPointId: params.pointId,
        }),
    ]);
    return (
        <SectionPage
            title="QC Report (Market & Warehouse)"
            description="Market ও warehouse QC report — date/point filter।"
            csvFileName="qc-market-warehouse.csv"
            result={result}
        >
            <FilterBar
                values={params}
                fields={[
                    { name: "date", label: "Date", type: "date" },
                    { name: "from", label: "From", type: "date" },
                    { name: "to", label: "To", type: "date" },
                    {
                        name: "pointId",
                        label: "Distribution Point",
                        type: "select",
                        options: points,
                    },
                ]}
            />
        </SectionPage>
    );
}
