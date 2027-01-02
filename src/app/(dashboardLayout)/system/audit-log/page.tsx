import { FilterBar } from "@/components/shared/FilterBar";
import { SectionPage } from "@/components/shared/SectionPage";
import { systemService } from "@/services/system.service";

export default async function Page({
    searchParams,
}: {
    searchParams: Promise<Record<string, string | undefined>>;
}) {
    const params = await searchParams;
    const result = await systemService.getAuditLogs({
        module: params.module,
        action: params.action,
        search: params.search,
        from: params.from,
        to: params.to,
        limit: "100",
    });
    return (
        <SectionPage
            title="Audit Log"
            description="View, filter and export the data below."
            csvFileName="audit-log.csv"
            result={result}
        >
            <FilterBar
                values={params}
                fields={[
                    { name: "search", label: "Search", type: "text" },
                    { name: "module", label: "Module", type: "text" },
                    { name: "action", label: "Action", type: "text" },
                    { name: "from", label: "From", type: "date" },
                    { name: "to", label: "To", type: "date" },
                ]}
            />
        </SectionPage>
    );
}
