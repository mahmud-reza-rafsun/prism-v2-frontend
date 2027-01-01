import { SectionPage } from "@/components/shared/SectionPage";
import { shipmentService } from "@/services/shipment.service";

export default async function Page() {
    const result = await shipmentService.getShipments();
    return (
        <SectionPage
            title="Invoices & Vouchers"
            description="Shipment invoice data।" csvFileName="invoices.csv"
            result={result}
        />
    );
}
