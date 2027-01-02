/* eslint-disable @typescript-eslint/no-unused-vars */
import { env } from "@/lib/env";
import { cookies } from "next/headers";

const AUTH_URL = env.NEXT_PUBLIC_AUTH_URL;

export const authService = {
    loginUser: async ({ email, password }: { email: string; password: string }) => {
        try {
            const cookieStore = await cookies();

            const res = await fetch(`${AUTH_URL}/api/v1/auth/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                cache: "no-store",
                body: JSON.stringify({ email, password }),
            });

            const contentType = res.headers.get("content-type");
            if (!contentType || !contentType.includes("application/json")) {
                return {
                    data: null,
                    error: "Server returned an invalid response. Please try again later.",
                };
            }

            const result = await res.json();

            if (!res.ok) {
                return {
                    data: null,
                    error: result.message || "Invalid email or password.",
                };
            }

            // 🔴 ১. Access Token সেভ করা
            const accessToken = result.data?.accessToken || result.accessToken;
            if (accessToken) {
                cookieStore.set("accessToken", accessToken, {
                    httpOnly: true,
                    secure: process.env.NODE_ENV === "production",
                    sameSite: "lax",
                    path: "/",
                });
            }

            // 🔴 ২. Better Auth Session Token সেভ করা (যা ব্যাকএন্ডের প্রধান চাহিদা)
            const sessionToken =
                result.data?.sessionToken ||
                result.data?.token ||
                result.sessionToken;

            if (sessionToken) {
                // আমরা হাইফেন (-) এবং অ্যান্ডারস্কোর (_) দুটো দিয়েই সেট করছি যেন কোনো মিস না হয়
                cookieStore.set("better-auth.session_token", sessionToken, {
                    httpOnly: true,
                    secure: process.env.NODE_ENV === "production",
                    sameSite: "lax",
                    path: "/",
                });
                cookieStore.set("better_auth.session_token", sessionToken, {
                    httpOnly: true,
                    secure: process.env.NODE_ENV === "production",
                    sameSite: "lax",
                    path: "/",
                });
            }

            // 🔴 ৩. যদি ব্যাকএন্ড সরাসরি `Set-Cookie` হেডার পাঠায়, তবে সেগুলো রিড করে সেট করা
            const setCookieHeader = res.headers.get("set-cookie");
            if (setCookieHeader) {
                const cookiesList = setCookieHeader.split(/,(?=[^;]+;)/);
                for (const cookieStr of cookiesList) {
                    const [nameValue] = cookieStr.split(";");
                    const [name, ...valueParts] = nameValue.split("=");
                    const value = valueParts.join("=");
                    if (name && value) {
                        cookieStore.set(name.trim(), value.trim(), {
                            httpOnly: true,
                            secure: process.env.NODE_ENV === "production",
                            sameSite: "lax",
                            path: "/",
                        });
                    }
                }
            }

            return { data: result.data, error: null };
        } catch (error) {
            return {
                data: null,
                error: "Unable to connect to server. Please check your network connection.",
            };
        }
    },

    logoutUser: async () => {
        const cookieStore = await cookies();
        try {
            const sessionToken =
                cookieStore.get("better-auth.session_token")?.value ||
                cookieStore.get("better_auth.session_token")?.value;
            const accessToken = cookieStore.get("accessToken")?.value;
            await fetch(`${AUTH_URL}/api/v1/auth/logout`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Cookie: `better-auth.session_token=${sessionToken}; accessToken=${accessToken}`,
                },
                cache: "no-store",
            });
        } catch {
            // backend call fail holeo local cookie clear kore logout hobe
        }
        cookieStore.delete("accessToken");
        cookieStore.delete("better-auth.session_token");
        cookieStore.delete("better_auth.session_token");
        cookieStore.delete("refreshToken");
        return { success: true };
    },
};
