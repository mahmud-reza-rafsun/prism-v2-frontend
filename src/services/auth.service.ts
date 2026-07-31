import { env } from "@/lib/env";
import { cookies } from "next/headers"

const AUTH_URL = env.AUTH_URL;

export const authService = {
    loginUser: async ({ email, password }: { email: string; password: string }) => {
        try {
            const cookieStore = await cookies();
            const sessionToken = cookieStore.get("better_auth.session_token")?.value || "";
            const accessToken = cookieStore.get("accessToken")?.value || "";

            const allCookies = `better_auth.session_token=${sessionToken}; accessToken=${accessToken}`;

            const res = await fetch(`${AUTH_URL}/api/v1/auth/login`, {
                method: "POST",
                headers: {
                    "content-type": "application/json",
                    "cookie": allCookies,
                },
                credentials: "include",
                cache: "no-store",
                body: JSON.stringify({ email, password })
            });

            const result = await res.json();

            if (!res.ok) {
                return { data: null, error: result.message || "Unauthorized" };
            }

            return { data: result.data, error: null };
        } catch (error) {
            console.log("Failed to login in ....", error);
            return { data: null, error: "Connection occurred!!!" }
        }
    }
}
