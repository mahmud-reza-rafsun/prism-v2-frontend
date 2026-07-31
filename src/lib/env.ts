import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
    server: {
        API_URL: z.string().url(),
        AUTH_URL: z.string().url(),
        FRONTEND_URL: z.string().url(),
        GET_SESSION: z.string().url()
    },
    client: {
        NEXT_PUBLIC_API_URL: z.string().url(),
        NEXT_PUBLIC_AUTH_URL: z.string().url(),
    },
    runtimeEnv: {
        API_URL: process.env.API_URL,
        AUTH_URL: process.env.AUTH_URL,
        FRONTEND_URL: process.env.FRONTEND_URL,
        GET_SESSION: process.env.GET_SESSION,
        NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
        NEXT_PUBLIC_AUTH_URL: process.env.NEXT_PUBLIC_AUTH_URL,
    },
});
