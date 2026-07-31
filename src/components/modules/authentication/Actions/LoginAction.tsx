/* eslint-disable @typescript-eslint/no-unused-vars */
import { authService } from "@/services/auth.service";

export async function LoginAction(email: string, password: string) {
    try {
        const res = await authService.loginUser({ email, password });
        return res;
    } catch (error) {
        return { success: false, error: "Faield to login" }
    }
}
