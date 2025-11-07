import { defineConfig } from "drizzle-kit";

import { config as loadEnv } from "dotenv";
import { resolve } from "path";

loadEnv({ path: resolve(process.cwd(), "../../.env") });

const defaultLocalUrl = "postgres://company:company@localhost:5432/company";

export default defineConfig({
  dialect: "postgresql",
  out: "./drizzle",
  schema: "./src/schema/**/*.ts",
  dbCredentials: { url: process.env.COMPANY_DATABASE_URL! || defaultLocalUrl },
});
