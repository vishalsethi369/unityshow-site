"use client";

import { FormEvent } from "react";
import { useCounter } from "@/hooks/useCounter";
import WorldMapSVG from "./WorldMapSVG";

export default function Hero() {
  const { count, increment } = useCounter();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const btn = e.currentTarget.querySelector("button") as HTMLButtonElement;
    btn.textContent = "Welcome to the movement!";
    btn.style.background = "#3d6e52";
    btn.disabled = true;
    increment();
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center
        text-center overflow-hidden px-6 pt-36 pb-28"
    >
      {/* Animated background map */}
      <div className="absolute inset-0 z-0">
        <WorldMapSVG idPrefix="hero">
          {/* Extra scatter dots for hero density */}
          <g fill="#FFE08A" style={{ animation: "nodeGlow2 4.5s ease-in-out infinite 0.5s" }}>
            {[[186,86],[220,118],[270,74],[542,66],[608,62],[560,90],[728,60],[860,78],
              [758,92],[840,53],[688,82],[562,146],[640,184]].map(([cx,cy]) => (
              <circle key={`h-${cx}-${cy}`} cx={cx * 560/1200} cy={cy * 340/675}
                r="1.3" opacity="0.65" />
            ))}
          </g>
        </WorldMapSVG>
      </div>

      {/* Vignette layers */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 50% 55%, transparent 25%, rgba(8,15,28,0.55) 60%, rgba(8,15,28,0.95) 100%),
            linear-gradient(to top, rgba(8,15,28,1) 0%, transparent 35%),
            linear-gradient(to bottom, rgba(8,15,28,0.8) 0%, transparent 20%)
          `,
        }}
      />

      {/* Content */}
      <div className="relative z-[2] max-w-[820px]">
        {/* Eyebrow */}
        <p className="hero-anim-1 text-gold text-[0.66rem] font-medium tracking-[0.48em] uppercase mb-8">
          The Global Unity Movement
        </p>

        {/* Headline */}
        <h1
          className="hero-anim-2 font-serif font-normal text-white mb-3 leading-[1.06]"
          style={{ fontSize: "clamp(3rem, 6.5vw, 5.5rem)" }}
        >
          One World.
          <br />
          <em className="text-gold">One Heart.</em>
        </h1>

        {/* Event tag pill */}
        <div className="hero-anim-3 inline-block text-[0.62rem] font-medium tracking-[0.55em] uppercase
          text-gold/70 border border-gold/20 rounded-sm px-3 py-1 mb-7">
          Global Unity Show
        </div>

        {/* Theme */}
        <p
          className="hero-anim-4 font-serif italic text-off/78 mb-8"
          style={{ fontSize: "clamp(1.2rem, 2.8vw, 2rem)" }}
        >
          Peace in the world begins with peace in the human heart.
        </p>

        {/* Sub */}
        <p className="hero-anim-5 text-[0.96rem] text-white/52 leading-[1.8] max-w-[480px] mx-auto mb-10">
          A global celebration of culture, peace, and human connection.
          <br />
          Launching in Vancouver.
        </p>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="hero-anim-6 flex flex-col gap-3 max-w-[400px] mx-auto mb-7"
        >
          <input
            id="hero-name"
            className="gum-input"
            type="text"
            placeholder="Your name"
            required
          />
          <input
            className="gum-input"
            type="email"
            placeholder="Your email"
            required
          />
          <button type="submit" className="btn-gold w-full">
            Join the Movement
          </button>
        </form>

        {/* Social proof */}
        <p className="hero-anim-7 text-[0.76rem] text-white/50">
          🌍{" "}
          <strong className="text-gold font-medium">
            {count.toLocaleString()} people
          </strong>{" "}
          already lighting the world
        </p>
      </div>

      {/* Scroll cue */}
      <div className="hero-anim-7 absolute bottom-10 left-1/2 -translate-x-1/2 z-[2]
        flex flex-col items-center gap-2">
        <span className="text-[0.58rem] tracking-[0.28em] uppercase text-gold/40">
          Scroll
        </span>
        <div
          className="scroll-cue-line w-px h-12"
          style={{ background: "linear-gradient(to bottom, rgba(233,196,106,0.5), transparent)" }}
        />
      </div>
    </section>
  );
}
