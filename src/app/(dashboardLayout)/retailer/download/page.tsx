import { FilterBar } from "@/components/shared/FilterBar";
import { SectionPage } from "@/components/shared/SectionPage";
import {
    areaOptions,
    pointOptions,
    regionOptions,
    territoryOptions,
} from "@/lib/server-options";
import { outletService } from "@/services/outlet.service";

export default async function Page({
    searchParams,
}: {
    searchParams: Promise<Record<string, string | undefined>>;
}) {
    const params = await searchParams;
    const [result, regions, areas, territories, points] = await Promise.all([
        outletService.getOutlets({
            regionId: params.regionId,
            areaId: params.areaId,
            territoryId: params.territoryId,
            distributionPointId: params.distributionPointId,
            section: params.section,
        }),
        regionOptions(),
        areaOptions(),
        territoryOptions(),
        pointOptions(),
    ]);

    return (
        <SectionPage
            title="Retailer Download"
            description="Filter করে Export CSV দিয়ে retailer list download করো।"
            csvFileName="retailer-download.csv"
            result={result}
        >
            <FilterBar
                values={params}
                fields={[
                    { name: "regionId", label: "Region", type: "select", options: regions },
                    { name: "areaId", label: "Area", type: "select", options: areas },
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
                ]}
            />
        </SectionPage>
    );
}
