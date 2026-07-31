import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const protectedRoutes = ["/dashboard"];
const authRoutes = ["/login", "/register", "/forgot-password"];

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // কুকি রিড করা
    const accessToken = request.cookies.get("accessToken")?.value;
    const sessionToken =
        request.cookies.get("better-auth.session_token")?.value ||
        request.cookies.get("better_auth.session_token")?.value;

    const isAuthenticated = Boolean(accessToken && sessionToken);

    // ১. লগইন না থাকলে এবং /dashboard বা এর নিচের যেকোনো রাউটে যাওয়ার চেষ্টা করলে
    const isProtectedRoute = protectedRoutes.some((route) =>
        pathname.startsWith(route)
    );

    if (isProtectedRoute && !isAuthenticated) {
        const loginUrl = new URL("/login", request.url);
        loginUrl.searchParams.set("callbackUrl", pathname);
        return NextResponse.redirect(loginUrl);
    }

    // ২. লগইন থাকলে এবং /login, /register ইত্যাদিতে যাওয়ার চেষ্টা করলে
    const isAuthRoute = authRoutes.some((route) => pathname.startsWith(route));

    if (isAuthRoute && isAuthenticated) {
        return NextResponse.redirect(new URL("/dashboard", request.url));
    }

    // ৩. হোম পেজ (/) হ্যান্ডেল করা
    if (pathname === "/") {
        if (isAuthenticated) {
            return NextResponse.redirect(new URL("/dashboard", request.url));
        } else {
            return NextResponse.redirect(new URL("/login", request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - api (API routes)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         */
        "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
    ],
};
