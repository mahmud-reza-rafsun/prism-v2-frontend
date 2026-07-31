import { createEnv } from "@t3-oss/env-core";
import z from "zod";

export const env = createEnv({
    clientPrefix: "NEXT_PUBLIC_",

    server: {
        API_URL: z.string().url(),
        AUTH_URL: z.string().url(),
        FRONTEND_URL: z.string().url()
    },
    client: {
        NEXT_PUBLIC_API_URL: z.string().url()
    },

    runtimeEnv: {
        APP_URL: process.env.APP_URL,
        AUTH_URL: process.env.AUTH_URL,
        NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
        FRONTEND_URL: process.env.FRONTEND_URL
    }
})
