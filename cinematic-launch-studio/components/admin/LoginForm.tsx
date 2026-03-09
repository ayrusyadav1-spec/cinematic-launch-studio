"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      if (!response.ok) {
        const payload = (await response.json()) as { error?: string };
        throw new Error(payload.error || "Login failed");
      }

      router.replace("/admin");
      router.refresh();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Login failed";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_20%_0%,rgba(90,212,255,0.16),transparent_45%),linear-gradient(160deg,#06080f,#111a2f_40%,#06080f_90%)] px-4 py-20 text-white">
      <div className="mx-auto w-full max-w-md">
        <div className="glass-panel rounded-3xl p-8">
          <p className="text-xs uppercase tracking-[0.2em] text-neon">Secure access</p>
          <h1 className="story-title mt-3 text-3xl">Admin Login</h1>
          <p className="mt-2 text-sm text-steel">Manage products, pricing, featured slots, and homepage content.</p>
          <form className="mt-6 space-y-4" onSubmit={submit}>
            <label className="block">
              <span className="mb-2 block text-sm text-steel">Email</span>
              <input
                required
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full rounded-xl border border-white/20 bg-slate-950/70 px-4 py-2.5 text-white outline-none transition focus:border-neon"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm text-steel">Password</span>
              <input
                required
                minLength={8}
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full rounded-xl border border-white/20 bg-slate-950/70 px-4 py-2.5 text-white outline-none transition focus:border-neon"
              />
            </label>
            {error ? <p className="text-sm text-rose-300">{error}</p> : null}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl border border-neon/50 bg-neon/10 px-4 py-3 text-sm font-medium transition hover:bg-neon/20 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
