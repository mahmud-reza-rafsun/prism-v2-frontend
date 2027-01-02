"use server";

import { authService } from "@/services/auth.service";

export async function LogoutAction() {
    try {
        await authService.logoutUser();
        return { success: true };
    } catch {
        return { success: false };
    }
}
