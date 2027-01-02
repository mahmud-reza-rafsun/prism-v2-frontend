import { FilterBar } from "@/components/shared/FilterBar";
import { SectionPage } from "@/components/shared/SectionPage";
import { TopSheetPdfButton } from "@/components/modules/back-margin/TopSheetPdfButton";
import { pointOptions } from "@/lib/server-options";
import { backMarginService } from "@/services/back-margin.service";

export default async function Page({
    searchParams,
}: {
    searchParams: Promise<Record<string, string | undefined>>;
}) {
    const params = await searchParams;
    const [points, result] = await Promise.all([
        pointOptions(),
        backMarginService.getTopSheet({
            pointId: params.pointId,
            from: params.from,
            to: params.to,
        }),
    ]);
    return (
        <SectionPage
            title="Back Margin — Top Sheet"
            description="Point আর date range দিয়ে top sheet দেখো, PDF download করো।"
            csvFileName="back-margin-top-sheet.csv"
            result={result}
        >
            <FilterBar
                values={params}
                fields={[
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
            <TopSheetPdfButton
                pointId={params.pointId}
                from={params.from}
                to={params.to}
            />
        </SectionPage>
    );
}
