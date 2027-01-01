import { apiFetch, queryString } from "./api.service";

export const salesPlanService = {
    getSalesPlans: (filters: { distributionPointId?: string; month?: string } = {}) =>
        apiFetch(`/sales-plan${queryString({ ...filters })}`),
};
