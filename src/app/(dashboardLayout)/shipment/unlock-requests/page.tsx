import { PageHeader } from "@/components/shared/PageHeader";
import { EmptyState, ErrorState } from "@/components/shared/States";
import { UnlockRequestTable } from "@/components/modules/shipment/ShipmentUnlockActions";
import { canUnlockShipment } from "@/constants/Role";
import { rowsFrom } from "@/lib/format";
import { apiFetch } from "@/services/api.service";
import { userService } from "@/services/user.service";

/** Unlock request list — শুধু SUPER_ADMIN / ADMIN (CX Admin)। */
export default async function Page() {
    const session = await userService.getSession();
    const user = session?.data?.data || session?.data || null;

    if (!canUnlockShipment(user?.role ?? null)) {
        return (
            <div className="space-y-6 p-4 lg:p-0">
                <PageHeader title="Shipment Unlock Requests" />
                <EmptyState message="This page is only for CX Admin (ADMIN) and Super Admin. You can send an Unlock Request from the Place Order page." />
            </div>
        );
    }

    const result = await apiFetch("/shipment/unlock-requests");
    return (
        <div className="space-y-6 p-4 lg:p-0">
            <PageHeader
                title="Shipment Unlock Requests"
                description="Approving a request will unlock the shipment."
            />
            {result.error ? <ErrorState message={result.error} /> : null}
            <UnlockRequestTable rows={rowsFrom(result.data)} />
        </div>
    );
}
