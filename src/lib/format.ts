import type { ApiRow, SelectOption } from "@/interface/api.interface";

/** Backend response envelope { success, data } অথবা সরাসরি data — দুটোই handle করে। */
export function unwrapData(payload: unknown): unknown {
    if (payload && typeof payload === "object" && !Array.isArray(payload)) {
        const obj = payload as ApiRow;
        if ("data" in obj) return obj.data;
    }
    return payload;
}

const ROW_KEYS = ["items", "rows", "results", "records", "list", "outlets", "users"];

/** যেকোনো shape থেকে row array বের করে। */
export function rowsFrom(data: unknown): ApiRow[] {
    if (Array.isArray(data)) {
        return data.map((item) =>
            item && typeof item === "object" ? (item as ApiRow) : { value: item }
        );
    }
    if (data && typeof data === "object") {
        const obj = data as ApiRow;
        for (const key of ROW_KEYS) {
            if (Array.isArray(obj[key])) return rowsFrom(obj[key]);
        }
        // object-এর ভিতরে প্রথম array-of-objects value
        for (const value of Object.values(obj)) {
            if (Array.isArray(value) && value.length > 0 && typeof value[0] === "object") {
                return rowsFrom(value);
            }
        }
    }
    return [];
}

/** Nested array গুলো আলাদা table হিসেবে দেখানোর জন্য। */
export function nestedTables(data: unknown): { title: string; rows: ApiRow[] }[] {
    if (!data || typeof data !== "object" || Array.isArray(data)) return [];
    const tables: { title: string; rows: ApiRow[] }[] = [];
    for (const [key, value] of Object.entries(data as ApiRow)) {
        if (Array.isArray(value) && value.length > 0 && typeof value[0] === "object") {
            tables.push({ title: humanize(key), rows: rowsFrom(value) });
        }
    }
    return tables;
}

export interface Metric {
    label: string;
    value: string;
}

/** Summary object-এর scalar (বিশেষ করে numeric) field গুলো card metric হিসেবে। */
export function metricsFrom(data: unknown, limit = 8): Metric[] {
    if (!data || typeof data !== "object" || Array.isArray(data)) return [];
    const metrics: Metric[] = [];
    const walk = (obj: ApiRow, prefix: string, depth: number) => {
        for (const [key, value] of Object.entries(obj)) {
            if (metrics.length >= limit) return;
            if (typeof value === "number") {
                metrics.push({
                    label: humanize(prefix ? `${prefix} ${key}` : key),
                    value: formatNumber(value),
                });
            } else if (
                depth < 1 &&
                value &&
                typeof value === "object" &&
                !Array.isArray(value)
            ) {
                walk(value as ApiRow, key, depth + 1);
            }
        }
    };
    walk(data as ApiRow, "", 0);
    return metrics;
}

export function humanize(key: string): string {
    return key
        .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
        .replace(/[_-]+/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase())
        .trim();
}

export function formatNumber(value: number): string {
    return new Intl.NumberFormat("en-US", { maximumFractionDigits: 3 }).format(value);
}

export function formatValue(value: unknown): string {
    if (value === null || value === undefined || value === "") return "—";
    if (typeof value === "number") return formatNumber(value);
    if (typeof value === "boolean") return value ? "Yes" : "No";
    if (typeof value === "string") {
        // ISO date হলে ছোট করে দেখাও
        if (/^\d{4}-\d{2}-\d{2}T/.test(value)) return value.slice(0, 10);
        return value;
    }
    if (Array.isArray(value)) {
        if (value.length === 0) return "—";
        return value
            .map((item) =>
                item && typeof item === "object"
                    ? String(
                          (item as ApiRow).name ??
                              (item as ApiRow).code ??
                              (item as ApiRow).id ??
                              ""
                      )
                    : String(item)
            )
            .filter(Boolean)
            .join(", ");
    }
    if (typeof value === "object") {
        const obj = value as ApiRow;
        return String(obj.name ?? obj.code ?? obj.title ?? obj.id ?? "—");
    }
    return String(value);
}

/** Nested object flatten করে table row বানায় (এক level)। */
export function flattenRow(row: ApiRow): ApiRow {
    const flat: ApiRow = {};
    for (const [key, value] of Object.entries(row)) {
        if (
            value &&
            typeof value === "object" &&
            !Array.isArray(value) &&
            !(value instanceof Date)
        ) {
            const nested = value as ApiRow;
            const label = nested.name ?? nested.code ?? nested.title;
            if (label !== undefined) {
                flat[key] = label;
            } else {
                for (const [nestedKey, nestedValue] of Object.entries(nested)) {
                    if (nestedValue === null || typeof nestedValue !== "object") {
                        flat[`${key}.${nestedKey}`] = nestedValue;
                    }
                }
            }
        } else {
            flat[key] = value;
        }
    }
    return flat;
}

const PRIORITY_KEYS = [
    "code", "name", "title", "date", "businessDate", "status", "point",
    "distributionPoint", "outlet", "sku", "brand", "quantity", "qty",
    "expected", "actual", "ordered", "received", "variance", "difference",
    "gap", "stt", "memo", "value", "amount", "total",
];

export function columnsFrom(rows: ApiRow[], limit = 14): string[] {
    const seen = new Set<string>();
    for (const row of rows.slice(0, 50)) {
        for (const key of Object.keys(row)) seen.add(key);
    }
    const keys = [...seen].filter((key) => !/password|token|secret/i.test(key));
    keys.sort((a, b) => {
        const ai = PRIORITY_KEYS.findIndex((p) => a.toLowerCase().includes(p));
        const bi = PRIORITY_KEYS.findIndex((p) => b.toLowerCase().includes(p));
        return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
    });
    return keys.slice(0, limit);
}

export function toCsv(rows: ApiRow[], columns: string[]): string {
    const escape = (value: unknown) => {
        const text = formatValue(value);
        return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
    };
    const header = columns.map((c) => escape(humanize(c))).join(",");
    const lines = rows.map((row) => columns.map((c) => escape(row[c])).join(","));
    return [header, ...lines].join("\n");
}

/** Select dropdown-এর option বানায় যেকোনো row shape থেকে। */
export function optionsFrom(
    rows: ApiRow[],
    labelKeys: string[] = ["name", "code", "title", "date"]
): SelectOption[] {
    return rows
        .map((row) => {
            const value = row.id ?? row._id ?? row.code ?? row.date;
            if (value === undefined || value === null) return null;
            const parts = labelKeys
                .map((key) => row[key])
                .filter((v) => v !== undefined && v !== null && v !== "")
                .map(String);
            const label = [...new Set(parts)].join(" — ") || String(value);
            return { value: String(value), label };
        })
        .filter((option): option is SelectOption => option !== null);
}

export function todayIso(): string {
    return new Date().toISOString().slice(0, 10);
}
