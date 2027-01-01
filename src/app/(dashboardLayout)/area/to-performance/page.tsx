import { SectionPage } from "@/components/shared/SectionPage";
import { reportsService } from "@/services/reports.service";

export default async function Page() {
    const result = await reportsService.getRouteWiseStt();
    return (
        <SectionPage
            title="TO Performance"
            description="Route-wise STT দিয়ে TO performance।"
            result={result}
        />
    );
}
