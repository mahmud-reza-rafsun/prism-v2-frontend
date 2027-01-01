import { cookies } from "next/headers";

import { env } from "@/lib/env";
import { unwrapData } from "@/lib/format";
import type { ApiResult } from "@/interface/api.interface";

const API_BASE = env.NEXT_PUBLIC_API_URL;

/**
 * Server-side API fetch — browser-এর সব cookie (backend থেকে আসা auth cookie সহ)
 * backend-এ forward করে। Frontend-এ কোনো auth cookie string set করা হয় না।
 * path হবে "/api/v1/..." ছাড়া, যেমন "/dashboard/summary"।
 */
export async function apiFetch<T = unknown>(
    path: string,
    init: RequestInit = {}
): Promise<ApiResult<T>> {
    try {
        const cookieStore = await cookies();
        const cookieHeader = cookieStore
            .getAll()
            .map((cookie) => `${cookie.name}=${cookie.value}`)
            .join("; ");

        const res = await fetch(`${API_BASE}/api/v1${path}`, {
            ...init,
            headers: {
                "Content-Type": "application/json",
                ...(cookieHeader ? { Cookie: cookieHeader } : {}),
                ...init.headers,
            },
            cache: "no-store",
        });

        const payload = await res.json().catch(() => null);

        if (!res.ok) {
            const message =
                (payload as { message?: string } | null)?.message ||
                `Request failed (${res.status})`;
            return { data: null, error: message, status: res.status };
        }

        return { data: unwrapData(payload) as T, error: null, status: res.status };
    } catch {
        return {
            data: null,
            error: "Unable to connect to server. Please check your network connection.",
            status: 0,
        };
    }
}

export function queryString(
    params: Record<string, string | undefined>
): string {
    const search = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
        if (value) search.set(key, value);
    }
    const text = search.toString();
    return text ? `?${text}` : "";
}
