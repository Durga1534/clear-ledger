import "server-only";

import { z } from "zod";

const envSchema = z.object({
    NODE_ENV: z
        .enum(["development", "test", "production"])
        .default("development"),
});

const parsedEnv = envSchema.safeParse(process.env);

if(!parsedEnv.success) {
    console.error(
        "Invalid environment configuration:", 
        z.treeifyError(parsedEnv.error), 
    );

    throw new Error("Invalid environment configuration");
}

export const env = parsedEnv.data;