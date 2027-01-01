import { apiFetch, queryString } from "./api.service";

export const hierarchyService = {
    getRegions: () => apiFetch("/region"),
    getAreas: (regionId?: string) => apiFetch(`/area${queryString({ regionId })}`),
    getTerritories: (areaId?: string) =>
        apiFetch(`/territory${queryString({ areaId })}`),
    getDistributions: () => apiFetch("/distribution"),
    getDistributionPoints: (territoryId?: string) =>
        apiFetch(`/distribution-point${queryString({ territoryId })}`),
};
