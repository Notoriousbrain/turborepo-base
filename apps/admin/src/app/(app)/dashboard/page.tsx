"use client";

import { trpc } from "@/src/lib/trpc/react";
import { authClient } from "@/src/lib/auth-client";
import { Button } from "@company/ui";

export default function DashboardPage() {
  const { data, isLoading } = trpc.me.me.useQuery();

  async function handleSignOut() {
    await authClient.signOut();
    window.location.href = "/signin";
  }

  if (isLoading) return <p>Loading…</p>;

  return (
    <main className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-semibold">Dashboard</h1>
        <Button onClick={handleSignOut} variant="outline">
          Sign Out
        </Button>
      </div>

      <pre className="bg-gray-100 text-black p-4 rounded">
        {JSON.stringify(data, null, 2)}
      </pre>
    </main>
  );
}
