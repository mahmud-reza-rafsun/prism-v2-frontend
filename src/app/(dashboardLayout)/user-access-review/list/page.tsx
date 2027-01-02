import { FilterBar } from "@/components/shared/FilterBar";
import { PageHeader } from "@/components/shared/PageHeader";
import { EmptyState, ErrorState } from "@/components/shared/States";
import { UserAccessReviewTable } from "@/components/modules/user-access/UserAccessReviewTable";
import { canReviewUserAccess } from "@/constants/Role";
import { rowsFrom } from "@/lib/format";
import { userAccessService } from "@/services/user-access.service";
import { userService } from "@/services/user.service";

/** User Access Review — শুধু SUPER_ADMIN / ADMIN / HEAD_OF_TRADE। */
export default async function Page({
    searchParams,
}: {
    searchParams: Promise<Record<string, string | undefined>>;
}) {
    const params = await searchParams;
    const session = await userService.getSession();
    const user = session?.data?.data || session?.data || null;
    const canReview = canReviewUserAccess(user?.role ?? null);

    if (!canReview) {
        return (
            <div className="space-y-6 p-4 lg:p-0">
                <PageHeader title="User Access Review — Review List" />
                <EmptyState message="This page is only for Super Admin, Admin (CX Admin), Business Manager and Head of Trade." />
            </div>
        );
    }

    const result = await userAccessService.getReviews(params.status);
    return (
        <div className="space-y-6 p-4 lg:p-0">
            <PageHeader
                title="User Access Review — Review List"
                description="Approve or reject user access requests with remarks."
            />
            {result.error ? <ErrorState message={result.error} /> : null}
            <FilterBar
                values={params}
                fields={[
                    {
                        name: "status",
                        label: "Status",
                        type: "select",
                        options: [
                            { value: "PENDING", label: "Pending" },
                            { value: "APPROVED", label: "Approved" },
                            { value: "REJECTED", label: "Rejected" },
                        ],
                    },
                ]}
            />
            <UserAccessReviewTable rows={rowsFrom(result.data)} canReview={canReview} />
        </div>
    );
}
