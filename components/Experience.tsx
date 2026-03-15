"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import SectionLabel from "./ui/SectionLabel";
import GoldRule from "./ui/GoldRule";

const CARDS = [
  {
    icon: "🚶",
    bg: "linear-gradient(145deg,#091828,#122038)",
    title: "Global Unity Walk",
    desc: "A ceremonial walk through Vancouver's streets — thousands moving as one, symbolizing humanity's shared journey forward.",
  },
  {
    icon: "🎭",
    bg: "linear-gradient(145deg,#180e24,#120828)",
    title: "Cultural Performances",
    desc: "Artists and musicians from every continent weaving a tapestry of human expression on a single global stage.",
  },
  {
    icon: "🎙️",
    bg: "linear-gradient(145deg,#0c1e20,#081518)",
    title: "Voices of Inspiration",
    desc: "Global leaders and wisdom teachers sharing messages that transcend borders and rekindle shared purpose.",
  },
  {
    icon: "🕯️",
    bg: "linear-gradient(145deg,#1c1808,#140e04)",
    title: "Collective Light Ceremony",
    desc: "Thousands of flames merge into a single luminous field — a living metaphor of unity and our shared light.",
  },
  {
    icon: "🧘",
    bg: "linear-gradient(145deg,#0c1620,#081018)",
    title: "Opening Meditation",
    desc: "A guided moment of stillness to open hearts and minds — the foundation from which all connection emerges.",
  },
];

export default function Experience() {
  const sectionRef = useScrollReveal() as React.RefObject<HTMLElement>;

  return (
    <section id="experience" ref={sectionRef} className="py-32 bg-navy-mid">
      <div className="max-w-[1140px] mx-auto px-8">
        <div className="reveal">
          <SectionLabel>The Event</SectionLabel>
          <GoldRule />
          <h2
            className="display mb-12"
            style={{ fontSize: "clamp(2.4rem, 5vw, 4.2rem)" }}
          >
            The <em>Experience</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {CARDS.map((card) => (
            <div
              key={card.title}
              className="reveal card-lift relative border border-gold/10 rounded-md overflow-hidden
                bg-white/[0.028] hover:border-gold/30"
            >
              {/* Visual */}
              <div
                className="h-36 flex items-center justify-center text-5xl relative"
                style={{ background: card.bg }}
              >
                <span>{card.icon}</span>
                {/* Fade overlay */}
                <div className="absolute inset-0"
                  style={{ background: "linear-gradient(to bottom, transparent 40%, rgba(13,27,42,0.6) 100%)" }} />
              </div>

              {/* Body */}
              <div className="p-5">
                <h3 className="font-serif text-white text-[1.05rem] leading-snug mb-2">
                  {card.title}
                </h3>
                <p className="text-[0.78rem] leading-[1.72] text-white/50">
                  {card.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
