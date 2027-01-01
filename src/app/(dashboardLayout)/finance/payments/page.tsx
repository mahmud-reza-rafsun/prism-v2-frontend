import { SectionPage } from "@/components/shared/SectionPage";
import { apiFetch } from "@/services/api.service";

export default async function Page() {
    const result = await apiFetch("/back-margin/letters");
    return (
        <SectionPage
            title="Payment Requests"
            description="Payment request list।"
            result={result}
        />
    );
}
