import Link from "next/link";

const FOOTER_LINK_GROUPS = [
  {
    title: "Browse",
    links: [
      { label: "Live Box Office", href: "#box-office" },
      { label: "Top Rated", href: "#top-rated" },
      { label: "Indie Gems", href: "#indie" },
      { label: "Documentaries", href: "#documentaries" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About NovaFlix", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Press", href: "#" },
      { label: "Investors", href: "#" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Center", href: "#" },
      { label: "Accessibility", href: "#" },
      { label: "Contact Us", href: "#" },
      { label: "Legal Notices", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative z-10 mt-24 border-t border-white/5 bg-black/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-16">
        <div className="flex flex-wrap items-start justify-between gap-8 text-white/70">
          {FOOTER_LINK_GROUPS.map((group) => (
            <div key={group.title} className="min-w-[160px] space-y-3 text-sm">
              <h3 className="font-semibold text-white/80">{group.title}</h3>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="transition hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} NovaFlix Labs. Crafted for cinematic enthusiasts.</p>
          <div className="flex items-center gap-4">
            <Link href="#" className="transition hover:text-white">
              Privacy
            </Link>
            <Link href="#" className="transition hover:text-white">
              Terms
            </Link>
            <Link href="#" className="transition hover:text-white">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
