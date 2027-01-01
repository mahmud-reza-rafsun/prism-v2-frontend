import { FilterBar } from "@/components/shared/FilterBar";
import { PageHeader } from "@/components/shared/PageHeader";
import { ErrorState } from "@/components/shared/States";
import {
    FinalSubmitPanel,
    FinalSubmitTable,
} from "@/components/modules/data-entry/FinalSubmit";
import { rowsFrom } from "@/lib/format";
import { pointOptions } from "@/lib/server-options";
import { userService } from "@/services/user.service";
import { webEntryService } from "@/services/web-entry.service";

export default async function Page({
    searchParams,
}: {
    searchParams: Promise<Record<string, string | undefined>>;
}) {
    const params = await searchParams;
    const [points, result, session] = await Promise.all([
        pointOptions(),
        webEntryService.getFinalSubmits({
            date: params.date,
            status: params.status,
            distributionPointId: params.distributionPointId,
        }),
        userService.getSession(),
    ]);
    const user = session?.data?.data || session?.data || null;
    const userPointId =
        user?.distributionPointId || user?.distributionPoint?.id || undefined;

    return (
        <div className="space-y-6 p-4 lg:p-0">
            <PageHeader
                title="Final Submit"
                description="Point sales final submit দিলে BM portal-এ দেখা যাবে। Approve/Reject শুধু BM / Super Admin / Admin।"
            />
            <FinalSubmitPanel
                points={points}
                userPointId={userPointId ? String(userPointId) : undefined}
            />
            <FilterBar
                values={params}
                fields={[
                    { name: "date", label: "Date", type: "date" },
                    {
                        name: "status",
                        label: "Status",
                        type: "select",
                        options: [
                            { value: "PENDING", label: "Pending" },
                            { value: "APPROVED", label: "Approved" },
                            { value: "REJECTED", label: "Rejected" },
                        ],
                    },
                    {
                        name: "distributionPointId",
                        label: "Point",
                        type: "select",
                        options: points,
                    },
                ]}
            />
            {result.error ? <ErrorState message={result.error} /> : null}
            <FinalSubmitTable rows={rowsFrom(result.data)} userRole={user?.role ?? null} />
        </div>
    );
}
