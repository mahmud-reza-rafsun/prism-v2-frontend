import { OutletEditPanel } from "@/components/modules/outlet/OutletEditPanel";
import { SectionPage } from "@/components/shared/SectionPage";
import { outletService } from "@/services/outlet.service";

export default async function Page() {
    const result = await outletService.getOutlets();
    return (
        <SectionPage
            title="Assigned Outlets"
            description="View, filter and export the data below." csvFileName="territory-outlets.csv"
            result={result}
        >
            <OutletEditPanel />
        </SectionPage>
    );
}
