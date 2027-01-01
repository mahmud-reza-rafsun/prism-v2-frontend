import { apiFetch, queryString } from "./api.service";

export const salesPlanService = {
    getSalesPlans: (filters: { distributionPointId?: string; month?: string } = {}) =>
        apiFetch(`/sales-plan${queryString({ ...filters })}`),
    getSkuControls: (filters: { source: string; pointId: string }) =>
        apiFetch(`/sales-plan/sku-control${queryString({ ...filters })}`),
};
