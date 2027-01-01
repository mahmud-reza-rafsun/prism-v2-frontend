import { SectionPage } from "@/components/shared/SectionPage";
import { outletService } from "@/services/outlet.service";

export default async function Page() {
    const result = await outletService.getOutlets();
    return (
        <SectionPage
            title="Outlet Visits & Stock"
            description="Outlet list ও stock অবস্থা।" csvFileName="area-outlets.csv"
            result={result}
        />
    );
}
