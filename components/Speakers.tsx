"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import SectionLabel from "./ui/SectionLabel";
import GoldRule from "./ui/GoldRule";

const SPEAKERS = [
  {
    icon: "🙏",
    name: "Deepak Chopra",
    role: "Author & Wellness Pioneer",
    bio:  "Bestselling author and global thought leader exploring consciousness, healing, and the full spectrum of human potential.",
  },
  {
    icon: "✨",
    name: "Daaji",
    role: "Heartfulness Guide",
    bio:  "Global spiritual guide and meditation teacher with millions of practitioners across 160 countries worldwide.",
  },
  {
    icon: "🌏",
    name: "Cultural Leader",
    role: "Peacebuilder",
    bio:  "A champion of cross-cultural dialogue, bringing communities together through the universal language of shared values.",
  },
  {
    icon: "💡",
    name: "To Be Announced",
    role: "Global Visionary",
    bio:  "An extraordinary voice in the movement for human dignity, compassion, and solidarity across every border.",
  },
];

export default function Speakers() {
  const sectionRef = useScrollReveal() as React.RefObject<HTMLElement>;

  return (
    <section id="voices" ref={sectionRef} className="py-32 bg-navy-deep">
      <div className="max-w-[1140px] mx-auto px-8">
        <div className="reveal">
          <SectionLabel>Speakers</SectionLabel>
          <GoldRule />
          <h2
            className="display mb-14"
            style={{ fontSize: "clamp(2.4rem, 5vw, 4.2rem)" }}
          >
            Voices of <em>Inspiration</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {SPEAKERS.map((s) => (
            <div
              key={s.name}
              className="reveal flex flex-col items-center text-center gap-4
                group"
            >
              {/* Avatar */}
              <div
                className="w-22 h-22 rounded-full flex items-center justify-center text-4xl
                  border border-gold/22 bg-gold/[0.07]
                  transition-all duration-300
                  group-hover:border-gold/60 group-hover:scale-105"
                style={{ width: "88px", height: "88px" }}
              >
                {s.icon}
              </div>

              <div>
                <p className="font-serif text-white text-[1.08rem] mb-1">{s.name}</p>
                <p className="text-[0.68rem] tracking-[0.1em] text-gold mb-2">{s.role}</p>
                <p className="text-[0.78rem] leading-[1.68] text-white/50">{s.bio}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="reveal text-center mt-14 font-serif italic text-[1.05rem] text-white/50">
          More voices to be announced — each one a light in the world.
        </p>
      </div>
    </section>
  );
}
