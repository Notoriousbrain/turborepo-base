"use client";
import { createTRPCReact } from "@trpc/react-query";
import type { AppRouter } from "@company/api";

export const trpc = createTRPCReact<AppRouter>();
