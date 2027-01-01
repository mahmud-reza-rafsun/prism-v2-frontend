import { GenericForm } from "@/components/shared/GenericForm";
import { SectionPage } from "@/components/shared/SectionPage";
import { pointOptions } from "@/lib/server-options";
import { apiFetch } from "@/services/api.service";
import { todayIso } from "@/lib/format";

export default async function Page() {
    const [points, result] = await Promise.all([
        pointOptions(),
        apiFetch("/back-margin/top-sheet"),
    ]);
    return (
        <SectionPage
            title="Back Margin — Top Sheet PDF"
            description="Point আর date range দিয়ে top sheet generate করো, list থেকে PDF download।"
            csvFileName="back-margin-top-sheet.csv"
            result={result}
        >
            <GenericForm
                title="Generate Top Sheet"
                endpoint="/back-margin/top-sheet"
                submitLabel="Generate"
                fields={[
                    {
                        name: "distributionPointId",
                        label: "Distribution Point",
                        type: "select",
                        options: points,
                        required: true,
                    },
                    {
                        name: "fromDate",
                        label: "From Date",
                        type: "date",
                        defaultValue: todayIso(),
                        required: true,
                    },
                    {
                        name: "toDate",
                        label: "To Date",
                        type: "date",
                        defaultValue: todayIso(),
                        required: true,
                    },
                ]}
            />
        </SectionPage>
    );
}
