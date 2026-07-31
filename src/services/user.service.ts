/* eslint-disable @typescript-eslint/no-unused-vars */
import { env } from "@/lib/env";
import { cookies } from "next/headers";

const NEXT_PUBLIC_API_URL = env.NEXT_PUBLIC_API_URL;

export const userService = {
    getSession: async function () {
        try {
            const cookieStore = await cookies();

            // ১. accessToken এবং sessionToken বের করা
            const accessToken = cookieStore.get("accessToken")?.value;

            // ব্রাউজারে অ্যান্ডারস্কোর (_) বা হাইফেন (-) যে নামেই থাক না কেন, মানটি নেওয়া
            const sessionToken =
                cookieStore.get("better-auth.session_token")?.value ||
                cookieStore.get("better_auth.session_token")?.value;

            // ২. যদি দুটি কুকির কোনো একটিও না থাকে, তাহলে ব্যাকএন্ডে ফেচ না করে সরাসরি ফ্রন্টএন্ড থেকেই রিটার্ন করে দেওয়া (Network Request বাঁচাবে)
            if (!sessionToken || !accessToken) {
                return { data: null, error: "No session or access token found in cookies" };
            }

            // ৩. ব্যাকএন্ডের চাহিদা অনুযায়ী এক্সাক্ট কি (Key) নাম দিয়ে কুকি হেডার তৈরি
            const cookieHeader = `better-auth.session_token=${sessionToken}; accessToken=${accessToken}`;

            const res = await fetch(`${NEXT_PUBLIC_API_URL}/api/v1/auth/me`, {
                headers: {
                    "Content-Type": "application/json",
                    "Cookie": cookieHeader, // ব্যাকএন্ডে সঠিক ফরম্যাটে কুকি যাবে
                },
                credentials: "include",
                cache: "no-store",
            });

            if (!res.ok) {
                return { data: null, error: "Failed to fetch session" };
            }

            const session = await res.json();
            console.log("Backend Response Session Data:", session); // 👈 টার্মিনালে বা কনসোলে চেক করুন
            return { data: session, error: null };
        } catch (error) {
            return { data: null, error: "Something Went Wrong" };
        }
    },
};
