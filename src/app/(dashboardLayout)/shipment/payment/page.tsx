import { SectionPage } from "@/components/shared/SectionPage";
import { shipmentService } from "@/services/shipment.service";

export default async function Page() {
    const result = await shipmentService.getShipments();
    return (
        <SectionPage
            title="Shipment Payment"
            description="Order-এর payment অবস্থা — total volume/value shipment list-এ দেখা যাবে।"
            csvFileName="shipment-payment.csv"
            result={result}
        />
    );
}
