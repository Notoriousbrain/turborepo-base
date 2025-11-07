import { pgEnum } from "drizzle-orm/pg-core";

export const userRoleEnum = pgEnum("user_role", [
  "user",
  "admin",
  "superadmin",
]);

export const companyTypeEnum = pgEnum("company_type", [
  "parent",
  "platforms",
  "re",
  "softtech",
  "hop",
]);
