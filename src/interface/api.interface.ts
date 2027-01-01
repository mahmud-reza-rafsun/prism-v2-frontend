export type ApiRow = Record<string, unknown>;

export interface ApiResult<T = unknown> {
    data: T | null;
    error: string | null;
    status: number;
}

export interface SelectOption {
    value: string;
    label: string;
}
