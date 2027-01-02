import { DataTable } from "@/components/shared/DataTable";
import { FilterBar } from "@/components/shared/FilterBar";
import { PageHeader } from "@/components/shared/PageHeader";
import { EmptyState, ErrorState } from "@/components/shared/States";
import { SummaryCards } from "@/components/shared/SummaryCards";
import { metricsFrom, nestedTables, rowsFrom } from "@/lib/format";
import {
    areaOptions,
    brandOptions,
    familyOptions,
    pointOptions,
    regionOptions,
    segmentOptions,
    territoryOptions,
} from "@/lib/server-options";
import { dashboardService } from "@/services/dashboard.service";
import { hierarchyService } from "@/services/hierarchy.service";
import { optionsFrom } from "@/lib/format";
import { userService } from "@/services/user.service";

/**
 * সব role-এর dashboard — portal style filter
 * (Region/Area/House/Territory/Points/Segment/Family/Brand) + summary widget
 * (STT Value, Closing Stock Value, MTD STT vs Plan) + section performance table।
 */
export default async function DashboardPage({
    searchParams,
}: {
    searchParams: Promise<Record<string, string | undefined>>;
}) {
    const params = await searchParams;
    const filters = {
        regionId: params.regionId,
        areaId: params.areaId,
        territoryId: params.territoryId,
        distributionPointId: params.distributionPointId,
        segmentId: params.segmentId,
        familyId: params.familyId,
        brandId: params.brandId,
        date: params.date,
    };

    const [
        result,
        session,
        regions,
        areas,
        territories,
        points,
        segments,
        families,
        brands,
        distributions,
    ] = await Promise.all([
        dashboardService.getSummary(filters),
        userService.getSession(),
        regionOptions(),
        areaOptions(),
        territoryOptions(),
        pointOptions(),
        segmentOptions(),
        familyOptions(),
        brandOptions(),
        hierarchyService.getDistributions(),
    ]);

    const user = session?.data?.data || session?.data || null;
    const metrics = metricsFrom(result.data);
    const tables = nestedTables(result.data);
    const mainRows = rowsFrom(result.data);
    const houses = optionsFrom(rowsFrom(distributions.data), ["name", "code"]);

    return (
        <div className="space-y-6 p-4 lg:p-0">
            <PageHeader
                title="Dashboard"
                description={
                    user?.name
                        ? `${user.name}${user.role ? ` (${user.role})` : ""} — STT Value, Closing Stock Value, MTD STT vs Plan`
                        : "STT Value, Closing Stock Value, MTD STT vs Plan"
                }
            />

            <FilterBar
                values={params}
                fields={[
                    { name: "regionId", label: "Region", type: "select", options: regions },
                    { name: "areaId", label: "Area", type: "select", options: areas },
                    { name: "houseId", label: "House", type: "select", options: houses },
                    {
                        name: "territoryId",
                        label: "Territory",
                        type: "select",
                        options: territories,
                    },
                    {
                        name: "distributionPointId",
                        label: "Points",
                        type: "select",
                        options: points,
                    },
                    { name: "segmentId", label: "Segment", type: "select", options: segments },
                    { name: "familyId", label: "Family", type: "select", options: families },
                    { name: "brandId", label: "Brand", type: "select", options: brands },
                    { name: "date", label: "Date", type: "date" },
                ]}
            />

            {result.error ? <ErrorState message={result.error} /> : null}
            <SummaryCards metrics={metrics} />

            {tables.length > 0 ? (
                tables.map((table) => (
                    <div key={table.title} className="space-y-3">
                        <h2 className="text-base font-semibold">
                            {table.title.toLowerCase().includes("section")
                                ? "Section Wise Performance"
                                : table.title}
                        </h2>
                        <DataTable rows={table.rows} csvFileName="dashboard-export.csv" />
                    </div>
                ))
            ) : mainRows.length > 0 ? (
                <div className="space-y-3">
                    <h2 className="text-base font-semibold">Section Wise Performance</h2>
                    <DataTable rows={mainRows} csvFileName="dashboard-export.csv" />
                </div>
            ) : !result.error && metrics.length === 0 ? (
                <EmptyState message="Dashboard data is not available yet." />
            ) : null}
        </div>
    );
}
