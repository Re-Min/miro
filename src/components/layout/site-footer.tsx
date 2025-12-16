import Link from "next/link";

const footerLinks = [
  {
    label: "Platform",
    items: [
      { label: "How It Works", href: "/how-it-works" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Pricing", href: "#" },
    ],
  },
  {
    label: "Resources",
    items: [
      { label: "Creator Network", href: "/" },
      { label: "Security", href: "#" },
      { label: "Support", href: "mailto:hello@microlect.ai" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-white/10 bg-slate-950/60">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-12 text-sm text-slate-300 md:flex-row md:justify-between">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand to-indigo-500 font-display text-2xl text-white">
              M
            </div>
            <div>
              <p className="font-display text-2xl text-white">Microlect</p>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                Pay for performance
              </p>
            </div>
          </div>
          <p className="max-w-sm text-slate-400">
            The AI platform for scaling with 100M+ verified micro-creators. Zero
            subscription fees. Pay only for outcomes.
          </p>
          <div className="flex gap-6 text-sm text-slate-300">
            <a href="mailto:hello@microlect.ai" className="hover:text-white">
              hello@microlect.ai
            </a>
            <a href="https://cal.com/team/microlect/microlect-demo" className="hover:text-white">
              Book a Demo
            </a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 text-sm">
          {footerLinks.map((section) => (
            <div key={section.label} className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
                {section.label}
              </p>
              <ul className="space-y-2">
                {section.items.map((item) => (
                  <li key={item.label}>
                    {item.href.startsWith("/") ? (
                      <Link href={item.href} className="hover:text-white">
                        {item.label}
                      </Link>
                    ) : (
                      <a href={item.href} className="hover:text-white">
                        {item.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/5 px-6 py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Microlect. All rights reserved.
      </div>
    </footer>
  );
}
