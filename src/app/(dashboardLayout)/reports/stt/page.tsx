import { FilterBar } from "@/components/shared/FilterBar";
import { SectionPage } from "@/components/shared/SectionPage";
import { AdsDownloadButton } from "@/components/modules/reports/ReportDownload";
import { pointOptions } from "@/lib/server-options";
import { reportsService } from "@/services/reports.service";

export default async function Page({
    searchParams,
}: {
    searchParams: Promise<Record<string, string | undefined>>;
}) {
    const params = await searchParams;
    const [result, points] = await Promise.all([
        reportsService.getRouteWiseStt({
            date: params.date,
            distributionPointId: params.distributionPointId,
        }),
        pointOptions(),
    ]);
    return (
        <SectionPage
            title="Route Wise STT Report"
            description="Route অনুযায়ী STT report। নিচ থেকে date range দিয়ে ADS download করা যাবে।"
            csvFileName="route-wise-stt.csv"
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
            <AdsDownloadButton />
        </SectionPage>
    );
}
