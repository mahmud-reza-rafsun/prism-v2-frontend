import { SectionPage } from "@/components/shared/SectionPage";
import { apiFetch } from "@/services/api.service";

export default async function Page() {
    const result = await apiFetch("/back-margin");
    return (
        <SectionPage
            title="Customer & Supplier Payments"
            description="Back margin payment data।"
            result={result}
        />
    );
}
