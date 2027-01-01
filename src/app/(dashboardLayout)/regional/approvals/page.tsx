import { SectionPage } from "@/components/shared/SectionPage";
import { webEntryService } from "@/services/web-entry.service";

export default async function Page() {
    const result = await webEntryService.getFinalSubmits();
    return (
        <SectionPage
            title="Regional Approvals & Leave"
            description="Final submit approval list।"
            result={result}
        />
    );
}
