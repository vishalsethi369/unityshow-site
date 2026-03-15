"use client";

import { useRef, FormEvent } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useCounter } from "@/hooks/useCounter";
import SectionLabel from "./ui/SectionLabel";
import GoldRule from "./ui/GoldRule";
import WorldMapSVG from "./WorldMapSVG";

// Continent bounding boxes [xMin, xMax, yMin, yMax] in 0-560 / 0-340 space
const ZONES = [
  [60, 145, 65, 140],   // North America
  [100, 152, 155, 235], // South America
  [240, 298, 55, 105],  // Europe
  [240, 312, 100, 205], // Africa
  [298, 456, 45, 130],  // Asia
  [398, 458, 183, 235], // Australia
];

export default function LightTheWorld() {
  const sectionRef = useScrollReveal() as React.RefObject<HTMLElement>;
  const { count, increment } = useCounter();
  const svgLightsRef = useRef<SVGGElement>(null);

  function addLight() {
    const g = svgLightsRef.current;
    if (!g) return;

    const zone = ZONES[Math.floor(Math.random() * ZONES.length)];
    const x = zone[0] + Math.random() * (zone[1] - zone[0]);
    const y = zone[2] + Math.random() * (zone[3] - zone[2]);

    const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    c.setAttribute("cx", x.toFixed(1));
    c.setAttribute("cy", y.toFixed(1));
    c.setAttribute("r",  (1.4 + Math.random() * 1.4).toFixed(1));
    c.setAttribute("fill",    "#E9C46A");
    c.setAttribute("opacity", "0");
    g.appendChild(c);

    let op = 0;
    const tid = setInterval(() => {
      op = Math.min(0.88, op + 0.1);
      c.setAttribute("opacity", String(op));
      if (op >= 0.88) clearInterval(tid);
    }, 28);

    increment();
  }

  return (
    <section id="light" ref={sectionRef} className="py-32 bg-navy-deep">
      <div className="max-w-[1140px] mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-24 items-center">

          {/* Left — copy */}
          <div>
            <SectionLabel className="reveal">Interactive</SectionLabel>
            <GoldRule className="reveal" />
            <h2
              className="reveal display mb-6"
              style={{ fontSize: "clamp(2.4rem, 5vw, 4.2rem)" }}
            >
              Light the <em>World</em>
            </h2>
            <p className="reveal text-[1.05rem] leading-[1.85] text-white/52 max-w-[420px] mb-10">
              Add your light to the Global Unity Movement. Every person who joins
              illuminates a new point on the map — together we form a constellation
              of shared humanity.
            </p>
            <button
              onClick={addLight}
              className="reveal btn-gold mb-8"
            >
              ☀ Add Your Light
            </button>

            {/* Counter */}
            <div className="reveal border border-gold/14 rounded bg-gold/[0.035] p-6
              flex items-end justify-between gap-4">
              <div>
                <p className="font-serif text-gold leading-none tracking-tight"
                  style={{ fontSize: "2.8rem" }}>
                  {count.toLocaleString()}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[0.62rem] font-medium tracking-[0.3em] uppercase text-gold mb-1">
                  Global Unity Index
                </p>
                <p className="text-[0.78rem] text-white/50">
                  people lighting the world
                </p>
              </div>
            </div>
          </div>

          {/* Right — map */}
          <div className="reveal">
            <div className="relative rounded-md overflow-hidden border border-gold/15"
              style={{ boxShadow: "0 0 60px rgba(233,196,106,0.06)" }}>
              <WorldMapSVG idPrefix="light">
                {/* Dynamic user lights mount here */}
                <g ref={svgLightsRef} />
              </WorldMapSVG>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
