import { SectionPage } from "@/components/shared/SectionPage";
import { apiFetch } from "@/services/api.service";

export default async function Page() {
    const result = await apiFetch("/back-margin");
    return (
        <SectionPage
            title="Expense Approvals"
            description="Expense approval সংক্রান্ত data।"
            result={result}
        />
    );
}
