import { apiFetch, queryString } from "./api.service";

export interface ReportFilters {
    date?: string;
    fromDate?: string;
    toDate?: string;
    regionId?: string;
    areaId?: string;
    territoryId?: string;
    distributionPointId?: string;
    segmentId?: string;
    familyId?: string;
    brandId?: string;
    [key: string]: string | undefined;
}

export const reportsService = {
    getSss: (filters: ReportFilters = {}) =>
        apiFetch(`/reports/sss${queryString({ ...filters })}`),
    getRouteWiseStt: (filters: ReportFilters = {}) =>
        apiFetch(`/reports/route-wise-stt${queryString({ ...filters })}`),
    getRouteWiseMemo: (filters: ReportFilters = {}) =>
        apiFetch(`/reports/route-wise-memo${queryString({ ...filters })}`),
    getDsRrs: (filters: ReportFilters = {}) =>
        apiFetch(`/reports/ds-rrs${queryString({ ...filters })}`),
    getByOutlet: (filters: ReportFilters = {}) =>
        apiFetch(`/reports/by-outlet${queryString({ ...filters })}`),
    /** Portal-এর বাড়তি report গুলো — backend-এ থাকলে data আসবে, না থাকলে error state। */
    getReport: (slug: string, filters: ReportFilters = {}) =>
        apiFetch(`/reports/${slug}${queryString({ ...filters })}`),
};
