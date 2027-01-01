import { SectionPage } from "@/components/shared/SectionPage";
import { stockService } from "@/services/stock.service";

export default async function Page() {
    const result = await stockService.getOwnPoint();
    return (
        <SectionPage
            title="General Ledger"
            description="Point-wise stock ledger।"
            result={result}
        />
    );
}
