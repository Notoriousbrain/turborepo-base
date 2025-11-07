"use client";

import { useRouter } from "next/navigation";

export default function DashboardHeader() {
  const router = useRouter();

  async function handleSignOut() {
    await fetch("/api/auth/sign-out", { method: "POST" });
    router.push("/login");
  }

  return (
    <header className="flex items-center justify-between border-b px-6 py-3">
      <h1 className="text-lg font-semibold">company Admin</h1>
      <button
        onClick={handleSignOut}
        className="rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50"
      >
        Sign out
      </button>
    </header>
  );
}
