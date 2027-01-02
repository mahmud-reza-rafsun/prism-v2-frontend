import { apiFetch, queryString } from "./api.service";

export const userAccessService = {
    getReviews: (status?: string) =>
        apiFetch(`/user-access/reviews${queryString({ status })}`),
};
