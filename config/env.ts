import "server-only";

import { z } from "zod";

const envSchema = z.object({
    NODE_ENV: z
        .enum(["development", "test", "production"])
        .default("development"),

    DATABASE_URL: z
      .string()
      .min(1, "DATABASE_URL is required")
      .refine(
        (value) => 
        value.startsWith("postgresql://") ||
        value.startsWith("postgres://"),
        "DATABASE_URL must be a PostgreSQL connection string",   
      ),   
});

const result = envSchema.safeParse(process.env);

if(!result.success) {
    const errors = result.error.issues
      .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
      .join("\n");

    throw new Error(`Invalid environment configuration:\n${errors}`);
}

export const env = result.data;