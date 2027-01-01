import { apiFetch, queryString } from "./api.service";

export const systemService = {
    getPermissions: () => apiFetch(`/system/permissions`),
    getAuditLogs: (filters: { module?: string; action?: string; search?: string; from?: string; to?: string; page?: string; limit?: string } = {}) =>
        apiFetch(`/system/audit-logs${queryString({ ...filters })}`),
};
