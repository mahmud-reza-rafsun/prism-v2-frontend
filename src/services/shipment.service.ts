import { apiFetch, queryString } from "./api.service";

export const shipmentService = {
    getShipments: (filters: { distributionPointId?: string; date?: string } = {}) =>
        apiFetch(`/shipment${queryString({ ...filters })}`),
    getNewShipments: (filters: { distributionPointId?: string; date?: string } = {}) =>
        apiFetch(`/new-shipment${queryString({ ...filters })}`),
    getShipmentDates: () => apiFetch("/shipment-date"),
};
