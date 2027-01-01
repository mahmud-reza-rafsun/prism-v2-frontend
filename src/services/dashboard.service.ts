import { apiFetch, queryString } from "./api.service";

export interface DashboardFilters {
    regionId?: string;
    areaId?: string;
    territoryId?: string;
    distributionPointId?: string;
    segmentId?: string;
    familyId?: string;
    brandId?: string;
    date?: string;
}

export const dashboardService = {
    getSummary: (filters: DashboardFilters = {}) =>
        apiFetch(`/dashboard/summary${queryString({ ...filters })}`),
};
