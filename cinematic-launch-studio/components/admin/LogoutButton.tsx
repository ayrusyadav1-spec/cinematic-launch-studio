"use client";

import { useRouter } from "next/navigation";

export function LogoutButton() {
  const router = useRouter();

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  };

  return (
    <button
      onClick={logout}
      className="rounded-xl border border-white/20 bg-white/5 px-3 py-2 text-sm text-white transition hover:border-neon"
    >
      Logout
    </button>
  );
}
