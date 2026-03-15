"use client";

import { useEffect, useState } from "react";

const links = [
  { label: "Movement",   href: "#light"      },
  { label: "Experience", href: "#experience" },
  { label: "Voices",     href: "#voices"     },
  { label: "Vision",     href: "#roadmap"    },
  { label: "Partners",   href: "#partners"   },
];

export default function Nav() {
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > 70);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function scrollTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function scrollToJoin() {
    (document.getElementById("hero-name") as HTMLInputElement)?.focus();
    document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between
        px-10 transition-all duration-300
        ${sticky ? "nav-sticky py-4" : "py-6"}`}
    >
      {/* Logo */}
      <button
        onClick={scrollTop}
        className="font-serif text-gold text-[1rem] tracking-[0.06em] bg-transparent border-0"
      >
        GUM{" "}
        <span className="text-[0.78rem] text-white/30 font-sans italic ml-1">
          Global Unity Movement
        </span>
      </button>

      {/* Links — hidden on mobile */}
      <ul className="hidden md:flex gap-9 list-none">
        {links.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              className="text-[0.72rem] font-normal tracking-[0.16em] uppercase
                text-white/50 hover:text-gold transition-colors"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>

      {/* CTAs */}
      <div className="flex items-center gap-4">
        <a
          href="#voices"
          className="btn-outline hidden sm:inline-flex text-[0.68rem] py-2 px-4"
        >
          Speakers
        </a>
        <button onClick={scrollToJoin} className="btn-gold py-[0.55rem] px-5 text-[0.7rem]">
          Join
        </button>
      </div>
    </nav>
  );
}
