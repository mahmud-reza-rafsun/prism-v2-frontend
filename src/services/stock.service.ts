import { apiFetch, queryString } from "./api.service";

export const stockService = {
    getStock: (filters: { distributionPointId?: string; date?: string } = {}) =>
        apiFetch(`/stock${queryString({ ...filters })}`),
    getIgt: (filters: { distributionPointId?: string; date?: string; status?: string } = {}) =>
        apiFetch(`/stock/igt${queryString({ ...filters })}`),
    getOwnPoint: (filters: { distributionPointId?: string; date?: string } = {}) =>
        apiFetch(`/stock/own-point${queryString({ ...filters })}`),
};
