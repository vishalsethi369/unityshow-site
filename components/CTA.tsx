"use client";

import { FormEvent } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useCounter } from "@/hooks/useCounter";
import SectionLabel from "./ui/SectionLabel";
import GoldRule from "./ui/GoldRule";

export default function CTA() {
  const sectionRef = useScrollReveal() as React.RefObject<HTMLElement>;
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
      id="cta"
      ref={sectionRef}
      className="py-40 text-center relative overflow-hidden"
    >
      {/* Background orb */}
      <div
        className="orb-breathe absolute rounded-full pointer-events-none"
        style={{
          width: "800px",
          height: "800px",
          top: "50%",
          left: "50%",
          background:
            "radial-gradient(circle, rgba(233,196,106,0.055) 0%, transparent 65%)",
        }}
      />

      <div className="relative z-10 max-w-[520px] mx-auto px-8">
        <div className="reveal">
          <SectionLabel className="flex justify-center">Be Part of It</SectionLabel>
          <GoldRule center />
          <h2
            className="display mb-5"
            style={{ fontSize: "clamp(3rem, 6.5vw, 5.5rem)" }}
          >
            Join the <em>Movement</em>
          </h2>
          <p className="text-[1.05rem] leading-[1.85] text-white/52 max-w-[440px] mx-auto">
            Be among the first to experience the Global Unity Show and carry
            this light wherever you are in the world.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="reveal grid grid-cols-1 sm:grid-cols-2 gap-3 mt-10"
        >
          <input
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
          <button type="submit" className="btn-gold sm:col-span-2 w-full">
            Join the Movement
          </button>
        </form>

        <p className="reveal text-[0.76rem] text-white/50 mt-5">
          🌍{" "}
          <strong className="text-gold font-medium">
            {count.toLocaleString()} people
          </strong>{" "}
          already lighting the world
        </p>
      </div>
    </section>
  );
}
