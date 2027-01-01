import { SectionPage } from "@/components/shared/SectionPage";
import { BackMarginLetterUpload } from "@/components/modules/back-margin/BackMarginLetters";
import { apiFetch } from "@/services/api.service";

export default async function Page() {
    const result = await apiFetch("/back-margin/letters");
    return (
        <SectionPage
            title="Back Margin — Letter Upload & Download"
            description="Back margin letter upload করো, আগের letter list থেকে download।"
            csvFileName="back-margin-letters.csv"
            result={result}
        >
            <BackMarginLetterUpload />
        </SectionPage>
    );
}
