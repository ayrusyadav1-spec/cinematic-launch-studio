import Link from "next/link";

export function TopNav() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-black/25 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6">
        <div className="font-display text-lg tracking-wide">ORBIT // X1</div>
        <nav className="flex items-center gap-6 text-sm text-steel">
          <a href="#features" className="transition hover:text-ink">
            Features
          </a>
          <a href="#specs" className="transition hover:text-ink">
            Specs
          </a>
          <a href="#pricing" className="transition hover:text-ink">
            Pricing
          </a>
          <Link
            href="/admin"
            className="rounded-full border border-white/30 px-4 py-1.5 text-xs text-ink transition hover:border-neon"
          >
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}
