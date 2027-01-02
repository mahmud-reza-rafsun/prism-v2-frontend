import { SectionPage } from "@/components/shared/SectionPage";
import { stockService } from "@/services/stock.service";

export default async function Page() {
    const result = await stockService.getOwnPoint();
    return (
        <SectionPage
            title="Stock Requests"
            description="View, filter and export the data below."
            result={result}
        />
    );
}
