"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import SectionLabel from "./ui/SectionLabel";
import GoldRule from "./ui/GoldRule";

const CULTURES = [
  { code: "CA", bg: "#0f1e35", color: "#6a9fd8" },
  { code: "JP", bg: "#281212", color: "#d87070" },
  { code: "BR", bg: "#0e2010", color: "#5acc78" },
  { code: "IN", bg: "#241808", color: "#d8a860" },
  { code: "NG", bg: "#0e2018", color: "#5adb98" },
  { code: "DE", bg: "#121228", color: "#8888d0" },
  { code: "MX", bg: "#0e2010", color: "#50cc80" },
  { code: "KR", bg: "#141228", color: "#9880d8" },
  { code: "ZA", bg: "#281410", color: "#d88060" },
  { code: "AU", bg: "#101228", color: "#6880d8" },
  { code: "FR", bg: "#101228", color: "#7070c8" },
  { code: "EG", bg: "#222010", color: "#c8c060" },
  { code: "SA", bg: "#0e2010", color: "#5acc70" },
  { code: "AR", bg: "#101228", color: "#6898d8" },
  { code: "TH", bg: "#101228", color: "#9068d8" },
  { code: "GH", bg: "#241808", color: "#c89860" },
  { code: "ID", bg: "#281212", color: "#d86060" },
  { code: "PK", bg: "#0e2018", color: "#60d898" },
  { code: "NO", bg: "#101228", color: "#6080d8" },
  { code: "PH", bg: "#281412", color: "#d87858" },
];

const TILES = Array.from({ length: 96 }, (_, i) => ({
  ...CULTURES[i % CULTURES.length],
  delay: `${(Math.random() * 2.5).toFixed(2)}s`,
}));

export default function Mosaic() {
  const sectionRef = useScrollReveal() as React.RefObject<HTMLElement>;

  return (
    <section id="mosaic" ref={sectionRef} className="py-32 overflow-hidden">
      {/* Heading */}
      <div className="max-w-[960px] mx-auto px-8 text-center mb-10">
        <SectionLabel className="reveal flex justify-center">Community</SectionLabel>
        <GoldRule center className="reveal" />
        <h2
          className="reveal display mb-4"
          style={{ fontSize: "clamp(2.4rem, 5vw, 4.2rem)" }}
        >
          Humanity Is a <em>Mosaic</em>
        </h2>
        <p className="reveal text-[1.05rem] leading-[1.85] text-white/52 max-w-[520px] mx-auto">
          Every culture is a piece of the whole. Every life, a tile in the
          pattern of our shared existence.
        </p>
      </div>

      {/* Grid */}
      <div className="max-w-[1140px] mx-auto px-8">
        <div
          className="reveal grid gap-[3px]"
          style={{ gridTemplateColumns: "repeat(12, 1fr)" }}
        >
          {TILES.map((tile, i) => (
            <div
              key={i}
              className="mosaic-tile aspect-square flex items-center justify-center
                rounded-sm text-[0.72rem] font-normal cursor-default"
              style={{
                background: tile.bg,
                color: tile.color,
                animationDelay: tile.delay,
              }}
            >
              {tile.code}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
