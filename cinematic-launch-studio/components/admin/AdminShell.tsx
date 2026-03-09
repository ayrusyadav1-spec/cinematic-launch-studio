"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, Sparkles } from "lucide-react";
import { cn } from "@/utils/cn";
import { LogoutButton } from "@/components/admin/LogoutButton";

const navItems = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package }
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_10%_10%,rgba(90,212,255,0.15),transparent_34%),linear-gradient(160deg,#06080f,#0a1120_45%,#06080f_100%)] text-white">
      <div className="mx-auto flex w-full max-w-7xl gap-6 px-5 py-6 lg:px-8">
        <aside className="glass-panel sticky top-6 h-[calc(100vh-3rem)] w-64 rounded-3xl p-5">
          <div className="flex items-center gap-3 border-b border-white/10 pb-4">
            <span className="rounded-xl border border-neon/40 bg-neon/10 p-2 text-neon">
              <Sparkles size={16} />
            </span>
            <div>
              <p className="text-sm uppercase tracking-[0.18em] text-steel">Admin</p>
              <p className="story-title text-xl">Orbit Console</p>
            </div>
          </div>
          <nav className="mt-5 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-xl border px-3 py-2 text-sm transition",
                    active
                      ? "border-neon/50 bg-neon/10 text-white"
                      : "border-transparent bg-white/5 text-steel hover:border-white/20 hover:text-white"
                  )}
                >
                  <Icon size={16} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-auto pt-6">
            <LogoutButton />
          </div>
        </aside>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
