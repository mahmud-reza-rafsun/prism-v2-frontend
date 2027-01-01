import { PageHeader } from "@/components/shared/PageHeader";
import { ErrorState } from "@/components/shared/States";
import { PlaceOrderGrid } from "@/components/modules/shipment/PlaceOrderGrid";
import { ShipmentTableWithUnlock } from "@/components/modules/shipment/ShipmentUnlockActions";
import { rowsFrom } from "@/lib/format";
import { pointOptions, shipmentSkuRows } from "@/lib/server-options";
import { shipmentService } from "@/services/shipment.service";
import { userService } from "@/services/user.service";

export default async function Page() {
    const [points, skus, datesResult, shipments, session] = await Promise.all([
        pointOptions(),
        shipmentSkuRows(),
        shipmentService.getShipmentDates(),
        shipmentService.getShipments(),
        userService.getSession(),
    ]);
    const user = session?.data?.data || session?.data || null;
    const dates = rowsFrom(datesResult.data)
        .map((row) => String(row.date ?? row.shipmentDate ?? row.name ?? ""))
        .filter(Boolean)
        .map((date) => date.slice(0, 10));

    return (
        <div className="space-y-6 p-4 lg:p-0">
            <PageHeader
                title="Shipment Order — Place Order"
                description="SKU × upcoming dates grid-এ order quantity দাও, তারপর Save Order।"
            />
            <PlaceOrderGrid points={points} skus={skus} dates={dates} />
            <div className="space-y-3">
                <h2 className="text-base font-semibold">Shipment List</h2>
                {shipments.error ? <ErrorState message={shipments.error} /> : null}
                <ShipmentTableWithUnlock
                    rows={rowsFrom(shipments.data)}
                    userRole={user?.role ?? null}
                />
            </div>
        </div>
    );
}
