"use client";
import { trpc } from "../trpc/react";

export function useSession() {
  const { data, isLoading } = trpc.session.current.useQuery(undefined, {
    retry: false,
    staleTime: 5 * 60_000,
  });

  return { session: data, loading: isLoading, authenticated: !!data };
}
