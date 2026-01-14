"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { setAdminSessionAction } from "./server-actions";

export function useAdminLogin() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function login(formData: FormData) {
    setLoading(true);
    setError(null);

    const username = formData.get("username") as string;
    const password = formData.get("password") as string;

    // Simple fixed credential check
    // In a real app, these would be in env vars and checked on the server
    const result = await setAdminSessionAction(username, password);

    if (result.success) {
      router.push("/admin/dashboard");
      router.refresh();
    } else {
      setError(result.error || "Invalid credentials");
      setLoading(false);
    }
  }

  return { login, loading, error };
}
