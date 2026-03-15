"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import SectionLabel from "./ui/SectionLabel";
import GoldRule from "./ui/GoldRule";

const STEPS = [
  { year: "Year 1 · 2024", city: "Vancouver", tag: "Origin City", active: true },
  { year: "Year 2 · 2025", city: "Toronto",   tag: "Coming Soon", active: false },
  { year: "Year 3 · 2026", city: "London",    tag: "Coming Soon", active: false },
  { year: "Year 4 · 2027", city: "Dubai",     tag: "Coming Soon", active: false },
];

export default function Vision() {
  const sectionRef = useScrollReveal() as React.RefObject<HTMLElement>;

  return (
    <section id="roadmap" ref={sectionRef} className="py-32 overflow-hidden">
      <div className="max-w-[960px] mx-auto px-8">

        {/* Heading */}
        <div className="text-center reveal">
          <SectionLabel className="flex justify-center">Global Vision</SectionLabel>
          <GoldRule center />
          <h2
            className="display mb-4"
            style={{ fontSize: "clamp(2.4rem, 5vw, 4.2rem)" }}
          >
            A Movement Across <em>the World</em>
          </h2>
          <p className="text-[1.05rem] leading-[1.85] text-white/52 max-w-[520px] mx-auto">
            What begins in Vancouver will grow into a global celebration of
            humanity — city by city, heart by heart.
          </p>
        </div>

        {/* Roadmap track */}
        <div className="reveal relative mt-20">
          {/* Connecting line */}
          <div
            className="absolute top-6 left-[12%] right-[12%] h-px z-0"
            style={{
              background:
                "linear-gradient(90deg, #b8953e, rgba(233,196,106,0.18))",
            }}
          />

          <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-8">
            {STEPS.map((step) => (
              <div key={step.city} className="flex flex-col items-center text-center">
                {/* Dot */}
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center
                    border font-serif text-[0.8rem] mb-5 transition-all duration-300
                    ${
                      step.active
                        ? "bg-gold text-navy-deep border-gold shadow-[0_0_24px_rgba(233,196,106,0.3)]"
                        : "bg-navy border-gold/28 text-gold"
                    }`}
                >
                  {step.active ? "●" : "○"}
                </div>

                <p
                  className={`text-[0.62rem] font-medium tracking-[0.22em] uppercase mb-1
                    ${step.active ? "text-gold" : "text-white/45"}`}
                >
                  {step.year}
                </p>
                <p className="font-serif text-white text-[1.3rem] mb-1">
                  {step.city}
                </p>
                <p className="text-[0.68rem] text-white/28 tracking-wide">
                  {step.tag}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
