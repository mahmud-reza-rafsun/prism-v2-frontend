import { SectionPage } from "@/components/shared/SectionPage";
import { hierarchyService } from "@/services/hierarchy.service";

export default async function Page() {
    const result = await hierarchyService.getDistributionPoints();
    return (
        <SectionPage
            title="Route Planning"
            description="Distribution point অনুযায়ী route plan।"
            result={result}
        />
    );
}
