import { PageHeader } from "@/components/shared/PageHeader";
import { ErrorState } from "@/components/shared/States";
import { IgtActionTable } from "@/components/modules/stock/IgtActionTable";
import { rowsFrom } from "@/lib/format";
import { stockService } from "@/services/stock.service";

export default async function Page() {
    const result = await stockService.getIgt();
    return (
        <div className="space-y-6 p-4 lg:p-0">
            <PageHeader
                title="IGT Accept/Reject"
                description="View, filter and export the data below."
            />
            {result.error ? <ErrorState message={result.error} /> : null}
            <IgtActionTable rows={rowsFrom(result.data)} />
        </div>
    );
}
