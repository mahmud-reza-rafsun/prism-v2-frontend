import { SectionPage } from "@/components/shared/SectionPage";
import { shipmentService } from "@/services/shipment.service";

export default async function Page() {
    const result = await shipmentService.getShipments();
    return (
        <SectionPage
            title="Shipment Payment"
            description="View, filter and export the data below."
            csvFileName="shipment-payment.csv"
            result={result}
        />
    );
}
