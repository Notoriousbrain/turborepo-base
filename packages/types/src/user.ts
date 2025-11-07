import type { ID, Timestamp } from "./base";

export type UserRole = "admin" | "editor" | "viewer";

export interface User {
  id: ID;
  name: string;
  email: string;
  role: UserRole;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
