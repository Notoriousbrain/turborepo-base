export type ID = string;
export type Timestamp = string;
export type Nullable<T> = T | null;
export type Optional<T> = T | undefined;
export type Json = Record<string, any>;

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
