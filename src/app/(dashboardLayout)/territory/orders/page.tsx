import { SectionPage } from "@/components/shared/SectionPage";
import { webEntryService } from "@/services/web-entry.service";

export default async function Page() {
    const result = await webEntryService.getSummary();
    return (
        <SectionPage
            title="Order Entry & Collections"
            description="View, filter and export the data below."
            result={result}
        />
    );
}
