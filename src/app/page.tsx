import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function HomePage() {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;
    const sessionToken =
        cookieStore.get("better-auth.session_token")?.value ||
        cookieStore.get("better_auth.session_token")?.value;

    const isAuthenticated = Boolean(accessToken && sessionToken);

    if (isAuthenticated) {
        redirect("/dashboard");
    } else {
        redirect("/login");
    }
}
