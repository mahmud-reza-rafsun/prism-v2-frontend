import { FilterBar } from "@/components/shared/FilterBar";
import { SectionPage } from "@/components/shared/SectionPage";
import { pointOptions } from "@/lib/server-options";
import { qcService } from "@/services/qc.service";

export default async function Page({
    searchParams,
}: {
    searchParams: Promise<Record<string, string | undefined>>;
}) {
    const params = await searchParams;
    const [points, result] = await Promise.all([
        pointOptions(),
        qcService.getSalesStock({
            date: params.date,
            pointId: params.pointId,
            from: params.from,
            to: params.to,
        }),
    ]);
    return (
        <SectionPage
            title="Sales & Stock QC"
            description="Sales ও stock QC — date/point filter, variance সহ।"
            csvFileName="qc-sales-stock.csv"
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
