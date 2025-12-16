import Link from "next/link";

const navItems = [
  { label: "Home", href: "/" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Case Studies", href: "/case-studies" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl">
      <div className="px-4 py-2 text-center text-xs font-semibold text-slate-200">
        <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-emerald-300">
          Performance Guaranteed
        </span>{" "}
        Pay only for verified results with Microlect.
      </div>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 rounded-3xl border border-white/10 bg-slate-900/60 px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-brand to-indigo-500 font-display text-lg text-white">
            M
          </div>
          <div>
            <p className="font-display text-xl text-white">Microlect</p>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
              Creator OS
            </p>
          </div>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-200 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="https://cal.com/team/microlect/microlect-demo"
            className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white transition hover:border-white/40"
          >
            Book a Demo
          </Link>
          <Link
            href="/how-it-works"
            className="hidden rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-200 md:inline-flex"
          >
            Create Campaigns
          </Link>
        </div>
      </div>
    </header>
  );
}
