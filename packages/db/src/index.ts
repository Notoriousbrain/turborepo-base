import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import * as schema from "./schema";
import { env } from "@company/env";

const defaultLocalUrl = "postgres://company:company@localhost:5432/company";

const connectionUrl = env.COMPANY_DATABASE_URL || defaultLocalUrl;

const globalForDb = globalThis as unknown as { conn?: postgres.Sql };

const conn =
  globalForDb.conn ??
  postgres(connectionUrl, {
    prepare: true,
    max: 5,
  });

if (process.env.NODE_ENV !== "production") globalForDb.conn = conn;

export const db = drizzle(conn, { schema });

export { schema };
export type DB = typeof db;
