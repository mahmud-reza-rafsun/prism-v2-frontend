import { PageHeader } from "@/components/shared/PageHeader";
import { ErrorState } from "@/components/shared/States";
import { UserAccessReviewTable } from "@/components/modules/user-access/UserAccessReviewTable";
import { rowsFrom } from "@/lib/format";
import { apiFetch } from "@/services/api.service";
import { usersService } from "@/services/users.service";

export default async function Page() {
    let result = await apiFetch("/user-access-review");
    // Review endpoint না থাকলে user list-ই review list হিসেবে দেখাও।
    if (result.error) {
        result = await usersService.getUsers();
    }
    return (
        <div className="space-y-6 p-4 lg:p-0">
            <PageHeader
                title="User Access Review — Review List"
                description="User access request approve বা reject করো।"
            />
            {result.error ? <ErrorState message={result.error} /> : null}
            <UserAccessReviewTable rows={rowsFrom(result.data)} />
        </div>
    );
}
