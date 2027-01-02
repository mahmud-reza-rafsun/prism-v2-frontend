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
    const filters = {
        date: params.date,
        fromDate: params.fromDate,
        toDate: params.toDate,
        distributionPointId: params.distributionPointId,
    };
    const [result, points] = await Promise.all([
        reportsService.getReport("sales-plan-vs-stt", filters),
        pointOptions(),
    ]);
    return (
        <SectionPage
            title="Sales Plan vs STT"
            description="View, filter and export the data below."
            csvFileName="sales-plan-vs-stt.csv"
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
