import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

const runtimeEnv =
  typeof Bun !== "undefined" && Bun.env ? Bun.env : process.env;

export const env = createEnv({
  server: {
    COMPANY_AUTH_SECRET: z.string().min(32),

    COMPANY_DATABASE_URL: z.string().url().optional(),

    GOOGLE_CLIENT_ID: z.string().min(1),
    GOOGLE_CLIENT_SECRET: z.string().min(1),

    VERCEL_URL: z.string().url().optional(),
  },
  experimental__runtimeEnv: runtimeEnv,
  skipValidation: process.env.NODE_ENV !== "production",
});
