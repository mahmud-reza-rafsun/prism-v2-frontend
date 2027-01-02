import { SectionPage } from "@/components/shared/SectionPage";
import { outletService } from "@/services/outlet.service";

export default async function Page() {
    const result = await outletService.getOutlets();
    return (
        <SectionPage
            title="Outlet Visits & Stock"
            description="View, filter and export the data below." csvFileName="area-outlets.csv"
            result={result}
        />
    );
}
