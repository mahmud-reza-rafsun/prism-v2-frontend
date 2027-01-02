import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";

import { env } from "@/lib/env";

/**
 * Client component-এর API call proxy — auth cookie server-side forward হয়,
 * browser JS-এ expose হয় না। শুধু known backend prefix গুলোই allow করা।
 */
const ALLOWED_PREFIXES = [
    "auth/me",
    "master-data",
    "outlet",
    "web-entry",
    "stock",
    "sales-plan",
    "final-submit",
    "reports",
    "dashboard",
    "user",
    "region",
    "area",
    "territory",
    "distribution",
    "distribution-point",
    "shipment",
    "new-shipment",
    "shipment-date",
    "back-margin",
    "qc",
    "user-access",
    "user-access-review",
];

async function handler(
    request: NextRequest,
    context: { params: Promise<{ path: string[] }> }
) {
    const { path } = await context.params;
    const joined = path.join("/");

    if (!ALLOWED_PREFIXES.some((prefix) => joined === prefix || joined.startsWith(`${prefix}/`))) {
        return NextResponse.json({ message: "Not allowed" }, { status: 403 });
    }

    const cookieStore = await cookies();
    const cookieHeader = cookieStore
        .getAll()
        .map((cookie) => `${cookie.name}=${cookie.value}`)
        .join("; ");

    const search = request.nextUrl.search;
    const contentType = request.headers.get("content-type") || "";
    const hasBody = !["GET", "HEAD"].includes(request.method);
    const body = hasBody ? await request.arrayBuffer() : undefined;

    try {
        const res = await fetch(
            `${env.NEXT_PUBLIC_API_URL}/api/v1/${joined}${search}`,
            {
                method: request.method,
                headers: {
                    ...(contentType ? { "Content-Type": contentType } : {}),
                    ...(cookieHeader ? { Cookie: cookieHeader } : {}),
                },
                body: body && body.byteLength > 0 ? body : undefined,
                cache: "no-store",
            }
        );

        // Binary (PDF/letter download) যাতে নষ্ট না হয় — arrayBuffer pass-through।
        const payload = await res.arrayBuffer();
        const headers: Record<string, string> = {
            "Content-Type":
                res.headers.get("content-type") || "application/json",
        };
        const disposition = res.headers.get("content-disposition");
        if (disposition) headers["Content-Disposition"] = disposition;
        return new NextResponse(payload, { status: res.status, headers });
    } catch {
        return NextResponse.json(
            { message: "Unable to connect to server." },
            { status: 502 }
        );
    }
}

export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const PATCH = handler;
export const DELETE = handler;
