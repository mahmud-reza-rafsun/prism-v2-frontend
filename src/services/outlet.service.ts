import { apiFetch, queryString } from "./api.service";

export interface OutletFilters {
    regionId?: string;
    areaId?: string;
    territoryId?: string;
    distributionPointId?: string;
    section?: string;
    search?: string;
}

export const outletService = {
    getOutlets: (filters: OutletFilters = {}) =>
        apiFetch(`/outlet${queryString({ ...filters })}`),
};
