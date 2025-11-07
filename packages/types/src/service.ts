import type { ID, Timestamp } from "./base";

export interface Service {
  id: ID;
  name: string;
  description?: string;
  category: "platform" | "re" | "softtech" | "hop";
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
