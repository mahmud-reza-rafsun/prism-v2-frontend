import { PageHeader } from "@/components/shared/PageHeader";
import { ErrorState } from "@/components/shared/States";
import {
    BackMarginLetterTable,
    BackMarginLetterUpload,
} from "@/components/modules/back-margin/BackMarginLetters";
import { rowsFrom } from "@/lib/format";
import { backMarginService } from "@/services/back-margin.service";

export default async function Page() {
    const result = await backMarginService.getLetters();
    return (
        <div className="space-y-6 p-4 lg:p-0">
            <PageHeader
                title="Back Margin — Letter Upload & Download"
                description="Back margin letter upload করো, আগের letter list থেকে download।"
            />
            {result.error ? <ErrorState message={result.error} /> : null}
            <BackMarginLetterUpload />
            <BackMarginLetterTable rows={rowsFrom(result.data)} />
        </div>
    );
}
