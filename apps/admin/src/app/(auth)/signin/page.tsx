"use client";

import { authClient } from "@/src/lib/auth-client";
import { Button } from "@company/ui";
import React from "react";

export const dynamic = "force-dynamic";

export default function LoginPage() {
  const [loading, setLoading] = React.useState<boolean>(false);

  const params = new URLSearchParams(
    typeof window !== "undefined" ? window.location.search : ""
  );
  const next = params.get("next");
  const callbackURL = next?.startsWith("/") ? next : "/dashboard";

  async function signInWith() {
    try {
      setLoading(true);
      await authClient.signIn.social({ provider: "google", callbackURL });
    } finally {
      setLoading(false);
    }
  }
  return (
    <main className="min-h-dvh grid place-items-center p-6">
      <div className="w-full max-w-sm rounded-xl border p-6 shadow-sm bg-white text-black">
        <h1 className="text-xl font-semibold mb-2">Sign in</h1>
        <p className="text-sm text-gray-500 mb-6">
          Use your company account to access the admin dashboard.
        </p>

        <div className="grid gap-3">
          <Button
            disabled={loading}
            onClick={signInWith}
            className="h-10 rounded-md border grid place-items-center hover:bg-gray-50"
          >
            Continue with Google
          </Button>
        </div>

        <p className="mt-6 text-xs text-gray-400">
          By continuing you agree to our Terms & Privacy.
        </p>
      </div>
    </main>
  );
}
