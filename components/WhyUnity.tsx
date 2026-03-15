"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import SectionLabel from "./ui/SectionLabel";
import GoldRule from "./ui/GoldRule";

export default function WhyUnity() {
  const sectionRef = useScrollReveal() as React.RefObject<HTMLElement>;

  return (
    <section id="why" ref={sectionRef} className="py-32 relative overflow-hidden">
      {/* Background orb */}
      <div
        className="orb-breathe absolute top-1/2 left-1/2 rounded-full pointer-events-none"
        style={{
          width: "700px",
          height: "700px",
          background: "radial-gradient(circle, rgba(233,196,106,0.045) 0%, transparent 70%)",
          transform: "translate(-50%, -50%)",
        }}
      />

      <div className="relative z-10 max-w-[1140px] mx-auto px-8">
        <div className="max-w-[740px]">
          <SectionLabel className="reveal">Our Purpose</SectionLabel>
          <GoldRule className="reveal" />
          <h2
            className="reveal display mb-7"
            style={{ fontSize: "clamp(2.4rem, 5vw, 4.2rem)" }}
          >
            The World Needs
            <br />
            More <em>Unity</em>
          </h2>

          {/* Pull-quote */}
          <p
            className="reveal font-serif font-normal leading-[1.45] text-white mb-8"
            style={{ fontSize: "clamp(1.5rem, 3.2vw, 2.6rem)" }}
          >
            In a world that often feels divided, the{" "}
            <em className="text-gold">Global Unity Movement</em> celebrates the
            values that connect us as human beings.
          </p>

          <p className="reveal text-[1.05rem] leading-[1.85] text-white/52">
            Through culture, music, storytelling, and shared experiences, the
            Global Unity Show brings communities together to rediscover empathy,
            peace, and human connection. Because peace in the world begins with
            peace in the human heart.
          </p>
        </div>
      </div>
    </section>
  );
}
