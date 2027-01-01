import { SectionPage } from "@/components/shared/SectionPage";
import { webEntryService } from "@/services/web-entry.service";

export default async function Page() {
    const result = await webEntryService.getSummary();
    return (
        <SectionPage
            title="Daily Visit Plans"
            description="Web entry summary দিয়ে visit অবস্থা।"
            result={result}
        />
    );
}
