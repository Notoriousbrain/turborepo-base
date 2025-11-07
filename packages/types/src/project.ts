import type { ID, Timestamp } from "./base"

export interface Project {
  id: ID
  name: string
  slug: string
  description?: string
  createdAt: Timestamp
  updatedAt: Timestamp
}
