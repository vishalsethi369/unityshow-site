"use client";

import { FormEvent } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import SectionLabel from "./ui/SectionLabel";
import GoldRule from "./ui/GoldRule";

const LOGO_SLOTS = [
  "Partner 01", "Partner 02", "Partner 03",
  "Partner 04", "Partner 05", "Partner 06", "Your Brand",
];

const INTERESTS = [
  "Founding Sponsor",
  "Cultural Partner",
  "Media Partner",
  "Community Partner",
  "Other",
];

export default function Partners() {
  const sectionRef = useScrollReveal() as React.RefObject<HTMLElement>;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const btn = e.currentTarget.querySelector("button") as HTMLButtonElement;
    btn.textContent = "Thank you — we'll be in touch soon";
    btn.style.background = "#3d6e52";
    btn.disabled = true;
  }

  return (
    <section id="partners" ref={sectionRef} className="py-32 bg-navy-deep">
      <div className="max-w-[1140px] mx-auto px-8">

        {/* Intro */}
        <div className="max-w-[600px] reveal">
          <SectionLabel>Founding Partners</SectionLabel>
          <GoldRule />
          <h2
            className="display mb-5"
            style={{ fontSize: "clamp(2.4rem, 5vw, 4.2rem)" }}
          >
            Build the Movement <em>Together</em>
          </h2>
          <p className="text-[1.05rem] leading-[1.85] text-white/52">
            Become a founding partner of the Global Unity Movement. Align your
            organization with a global mission of peace, culture, and human
            connection.
          </p>
        </div>

        {/* Logo placeholders */}
        <div className="reveal flex flex-wrap gap-3 my-12">
          {LOGO_SLOTS.map((slot) => (
            <div
              key={slot}
              className="logo-slot w-[138px] h-[50px] flex items-center justify-center
                border border-gold/12 rounded text-[0.62rem] tracking-[0.2em]
                uppercase text-white/25"
            >
              {slot}
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="reveal">
          <h3 className="font-serif text-white text-[1.6rem] mb-2">
            Become a Partner
          </h3>
          <p className="text-[0.88rem] text-white/50 mb-7">
            Our team will be in touch within 48 hours.
          </p>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-[540px]"
          >
            <input className="gum-input" type="text"  placeholder="Your name"     required />
            <input className="gum-input" type="text"  placeholder="Organization"  required />
            <input className="gum-input" type="email" placeholder="Email address" required />
            <select className="gum-input gum-select" defaultValue="">
              <option value="" disabled>Partnership interest</option>
              {INTERESTS.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
            <button type="submit" className="btn-gold sm:col-span-2 w-full">
              Become a Partner →
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}
