import { apiFetch, queryString } from "./api.service";

export const usersService = {
    getMe: () => apiFetch("/auth/me"),
    getUsers: (filters: { role?: string; search?: string } = {}) =>
        apiFetch(`/user${queryString({ ...filters })}`),
};
