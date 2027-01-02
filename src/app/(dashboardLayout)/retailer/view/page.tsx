import { OutletEditPanel } from "@/components/modules/outlet/OutletEditPanel";
import { FilterBar } from "@/components/shared/FilterBar";
import { GenericForm } from "@/components/shared/GenericForm";
import { SectionPage } from "@/components/shared/SectionPage";
import { optionsFrom, rowsFrom } from "@/lib/format";
import {
    areaOptions,
    pointOptions,
    regionOptions,
    territoryOptions,
} from "@/lib/server-options";
import { hierarchyService } from "@/services/hierarchy.service";
import { outletService } from "@/services/outlet.service";
import { OutletUpload } from "@/components/modules/retailer/OutletUpload";
import { userService } from "@/services/user.service";

export default async function Page({
    searchParams,
}: {
    searchParams: Promise<Record<string, string | undefined>>;
}) {
    const params = await searchParams;
    const session = await userService.getSession();
    const user = session?.data?.data || session?.data || null;
    const [result, regions, areas, territories, points, distributions] =
        await Promise.all([
            outletService.getOutlets({
                regionId: params.regionId,
                areaId: params.areaId,
                territoryId: params.territoryId,
                distributionPointId: params.distributionPointId,
                section: params.section,
                search: params.search,
            }),
            regionOptions(),
            areaOptions(),
            territoryOptions(),
            pointOptions(),
            hierarchyService.getDistributions(),
        ]);
    const distributors = optionsFrom(rowsFrom(distributions.data), ["name", "code"]);

    return (
        <SectionPage
            title="Retailer View"
            description="Region → Area → Distributor → Territory → Point → Section → Outlet"
            csvFileName="retailers.csv"
            result={result}
        >
            <FilterBar
                values={params}
                fields={[
                    { name: "regionId", label: "Region", type: "select", options: regions },
                    { name: "areaId", label: "Area", type: "select", options: areas },
                    {
                        name: "distributionId",
                        label: "Distributor",
                        type: "select",
                        options: distributors,
                    },
                    {
                        name: "territoryId",
                        label: "Territory",
                        type: "select",
                        options: territories,
                    },
                    {
                        name: "distributionPointId",
                        label: "Point",
                        type: "select",
                        options: points,
                    },
                    { name: "section", label: "Section", placeholder: "Section name" },
                    { name: "search", label: "Search", placeholder: "Outlet name / code" },
                ]}
            />
            <OutletUpload userRole={user?.role ?? null} />
            <OutletEditPanel points={points} />
            <GenericForm
                title="Add New Retailer / Outlet"
                endpoint="/outlet"
                submitLabel="Create Outlet"
                fields={[
                    { name: "name", label: "Outlet Name", required: true },
                    { name: "code", label: "Outlet Code", required: true },
                    {
                        name: "distributionPointId",
                        label: "Distribution Point",
                        type: "select",
                        options: points,
                        required: true,
                    },
                    { name: "section", label: "Section" },
                    { name: "route", label: "Route" },
                    { name: "classification", label: "Classification", placeholder: "GTC" },
                    { name: "ownerName", label: "Owner Name" },
                    { name: "phone", label: "Phone", type: "tel" },
                    { name: "address", label: "Address", type: "textarea" },
                ]}
            />
        </SectionPage>
    );
}
