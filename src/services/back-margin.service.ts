import { apiFetch, queryString } from "./api.service";

export interface TopSheetFilters {
    pointId?: string;
    from?: string;
    to?: string;
}

export const backMarginService = {
    getLetters: () => apiFetch("/back-margin/letters"),
    getTopSheet: (filters: TopSheetFilters = {}) =>
        apiFetch(
            `/back-margin/top-sheet${queryString({
                pointId: filters.pointId,
                distributionPointId: filters.pointId,
                from: filters.from,
                to: filters.to,
                fromDate: filters.from,
                toDate: filters.to,
            })}`
        ),
};
