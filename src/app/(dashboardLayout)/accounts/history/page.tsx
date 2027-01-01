import { SectionPage } from "@/components/shared/SectionPage";
import { stockService } from "@/services/stock.service";

export default async function Page() {
    const result = await stockService.getIgt();
    return (
        <SectionPage
            title="Transaction History"
            description="IGT transaction history।" csvFileName="transactions.csv"
            result={result}
        />
    );
}
