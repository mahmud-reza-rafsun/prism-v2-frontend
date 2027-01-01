import { SectionPage } from "@/components/shared/SectionPage";
import { hierarchyService } from "@/services/hierarchy.service";

export default async function Page() {
    const result = await hierarchyService.getAreas();
    return (
        <SectionPage
            title="Area Overview"
            description="সব area list।"
            result={result}
        />
    );
}
