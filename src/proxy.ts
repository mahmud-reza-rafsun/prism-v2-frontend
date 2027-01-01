import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const authRoutes = ["/login", "/register", "/forget-password", "/forgot-password"];

/**
 * Login ছাড়া dashboard-এর কোনো page-এ ঢোকা যাবে না।
 * Cookie backend থেকে আসে — এখানে শুধু presence check, কোনো cookie set হয় না।
 */
export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;

    const accessToken = request.cookies.get("accessToken")?.value;
    const sessionToken =
        request.cookies.get("better-auth.session_token")?.value ||
        request.cookies.get("better_auth.session_token")?.value;
    const isAuthenticated = Boolean(accessToken && sessionToken);

    const isAuthRoute = authRoutes.some((route) => pathname.startsWith(route));

    if (isAuthRoute && isAuthenticated) {
        return NextResponse.redirect(new URL("/dashboard", request.url));
    }

    if (!isAuthRoute && pathname !== "/" && !isAuthenticated) {
        const loginUrl = new URL("/login", request.url);
        loginUrl.searchParams.set("callbackUrl", pathname);
        return NextResponse.redirect(loginUrl);
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*|/login|/register|/forget-password|/forgot-password)",
    ],
};
