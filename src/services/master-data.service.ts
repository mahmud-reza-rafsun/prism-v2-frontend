import { apiFetch } from "./api.service";

export const masterDataService = {
    getSegments: () => apiFetch("/master-data/segments"),
    getFamilies: () => apiFetch("/master-data/families"),
    getBrands: () => apiFetch("/master-data/brands"),
    getSttSkus: () => apiFetch("/master-data/stt-skus"),
    getShipmentSkus: () => apiFetch("/master-data/shipment-skus"),
    getBusinessDates: () => apiFetch("/master-data/business-dates"),
};
