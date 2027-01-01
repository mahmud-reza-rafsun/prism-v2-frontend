/**
 * Client component থেকে API call — route handler proxy (/api/proxy/...) হয়ে যায়,
 * তাই auth cookie browser JS-এ expose হয় না, server-side forward হয়।
 * path হবে "/api/v1/..." ছাড়া, যেমন "/web-entry/sales"।
 */
export async function clientApi<T = unknown>(
    path: string,
    init: RequestInit = {}
): Promise<{ data: T | null; error: string | null }> {
    try {
        const isFormData = init.body instanceof FormData;
        const res = await fetch(`/api/proxy${path}`, {
            ...init,
            headers: {
                ...(isFormData ? {} : { "Content-Type": "application/json" }),
                ...init.headers,
            },
        });
        const payload = await res.json().catch(() => null);
        if (!res.ok) {
            return {
                data: null,
                error:
                    (payload as { message?: string } | null)?.message ||
                    `Request failed (${res.status})`,
            };
        }
        const data =
            payload && typeof payload === "object" && "data" in payload
                ? (payload as { data: T }).data
                : (payload as T);
        return { data, error: null };
    } catch {
        return { data: null, error: "Unable to connect to server." };
    }
}
