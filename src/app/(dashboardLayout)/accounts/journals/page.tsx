import { SectionPage } from "@/components/shared/SectionPage";
import { stockService } from "@/services/stock.service";

export default async function Page() {
    const result = await stockService.getStock();
    return (
        <SectionPage
            title="Journal Entries"
            description="Stock movement journal view।"
            result={result}
        />
    );
}
