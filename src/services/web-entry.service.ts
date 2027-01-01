import { apiFetch, queryString } from "./api.service";

export const webEntryService = {
    getOutlets: (distributionPointId?: string, section?: string) =>
        apiFetch(
            `/web-entry/outlets${queryString({ distributionPointId, section })}`
        ),
    getSummary: (distributionPointId?: string, date?: string) =>
        apiFetch(`/web-entry/summary${queryString({ distributionPointId, date })}`),
    getFinalSubmits: (filters: {
        date?: string;
        status?: string;
        distributionPointId?: string;
    } = {}) => apiFetch(`/final-submit${queryString({ ...filters })}`),
};
