import { SectionPage } from "@/components/shared/SectionPage";
import { hierarchyService } from "@/services/hierarchy.service";

export default async function Page() {
    const result = await hierarchyService.getTerritories();
    return (
        <SectionPage
            title="Territory Overview"
            description="সব territory list।"
            result={result}
        />
    );
}
