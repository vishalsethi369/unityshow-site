const LINKS = [
  { label: "Contact",  href: "mailto:hello@globalunitymovement.com" },
  { label: "LinkedIn", href: "#", external: true },
  { label: "Sponsors", href: "#partners" },
  { label: "Media",    href: "#" },
];

export default function Footer() {
  return (
    <footer className="px-10 py-12 border-t border-gold/[0.09]">
      <div className="max-w-[1140px] mx-auto flex flex-wrap items-center justify-between gap-6">

        {/* Brand — founder kept subtle */}
        <div className="text-[0.82rem] text-white/50 leading-relaxed">
          Global Unity Movement
          <br />
          <span className="text-gold/80">Founded by Vishal Sethi</span>
        </div>

        {/* Nav links */}
        <nav className="flex flex-wrap gap-8">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="text-[0.68rem] font-normal tracking-[0.16em] uppercase
                text-white/28 hover:text-gold transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Copyright */}
        <p className="text-[0.66rem] text-white/22 tracking-[0.06em]">
          © {new Date().getFullYear()} Global Unity Movement
        </p>

      </div>
    </footer>
  );
}
