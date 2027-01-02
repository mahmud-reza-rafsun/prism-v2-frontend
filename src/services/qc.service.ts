import { apiFetch, queryString } from "./api.service";

export interface QcFilters {
    date?: string;
    pointId?: string;
    from?: string;
    to?: string;
}

/** QC query: date / pointId / from / to (backend-এর নাম অনুযায়ী, alias সহ)। */
function qcQuery(filters: QcFilters): string {
    return queryString({
        date: filters.date,
        pointId: filters.pointId,
        distributionPointId: filters.pointId,
        from: filters.from,
        to: filters.to,
        fromDate: filters.from,
        toDate: filters.to,
    });
}

export const qcService = {
    getShipmentOrders: (filters: QcFilters = {}) =>
        apiFetch(`/qc/shipment-order${qcQuery(filters)}`),
    getDataEntries: (filters: QcFilters = {}) =>
        apiFetch(`/qc/data-entry${qcQuery(filters)}`),
    getSalesStock: (filters: QcFilters = {}) =>
        apiFetch(`/qc/sales-stock${qcQuery(filters)}`),
    getSummary: (filters: QcFilters = {}) =>
        apiFetch(`/qc/summary${qcQuery(filters)}`),
};
