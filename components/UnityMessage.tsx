"use client";

import { useState, FormEvent } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import SectionLabel from "./ui/SectionLabel";
import GoldRule from "./ui/GoldRule";

const TEMPLATES = [
  (o: string, u: string) =>
    `From ${o} to the world — ${u.toLowerCase()} is the light that unites us all.`,
  (o: string, u: string) =>
    `A voice rising from ${o}: unity is the recognition that ${u.toLowerCase()}. This is where peace begins.`,
  (o: string, u: string) =>
    `From ${o}, I carry this truth: ${u}. In that belief, the world grows smaller and the heart grows larger.`,
  (o: string, u: string) =>
    `Standing in ${o}, I feel it clearly — ${u}. That is the seed of every lasting peace.`,
  (o: string, u: string) =>
    `${o} to the world — unity begins when we recognize the same light in every human heart. For me, that means ${u.toLowerCase()}.`,
  (o: string, u: string) =>
    `Peace is not distant. From ${o}, I know that ${u.toLowerCase()} — and that knowledge changes everything.`,
];

const SHARE_PLATFORMS = [
  { label: "LinkedIn",   key: "linkedin"   },
  { label: "Twitter / X", key: "twitter"   },
  { label: "Instagram",  key: "instagram"  },
  { label: "WhatsApp",   key: "whatsapp"   },
];

export default function UnityMessage() {
  const sectionRef = useScrollReveal() as React.RefObject<HTMLElement>;
  const [from, setFrom]       = useState("");
  const [unity, setUnity]     = useState("");
  const [message, setMessage] = useState("");

  function generate(e: FormEvent) {
    e.preventDefault();
    const origin    = from.trim()  || "the world";
    const meaning   = unity.trim() || "we are all connected";
    const tmpl = TEMPLATES[Math.floor(Math.random() * TEMPLATES.length)];
    setMessage(tmpl(origin, meaning));
  }

  function share(platform: string) {
    if (!message) return;
    const text = encodeURIComponent(
      `"${message}" #GlobalUnityMovement #OneWorldOneHeart`
    );
    const url  = encodeURIComponent("https://globalunitymovement.com");
    const destinations: Record<string, string> = {
      linkedin:  `https://www.linkedin.com/sharing/share-offsite/?url=${url}&summary=${text}`,
      twitter:   `https://twitter.com/intent/tweet?text=${text}`,
      instagram: "https://www.instagram.com/",
      whatsapp:  `https://wa.me/?text=${text}`,
    };
    window.open(destinations[platform] ?? "#", "_blank", "noopener");
  }

  return (
    <section id="ai" ref={sectionRef} className="py-32 overflow-hidden">
      <div className="max-w-[780px] mx-auto px-8">
        {/* Heading */}
        <div className="text-center reveal">
          <SectionLabel className="justify-center flex">Interactive</SectionLabel>
          <GoldRule center />
          <h2
            className="display mb-4"
            style={{ fontSize: "clamp(2.4rem, 5vw, 4.2rem)" }}
          >
            Your Unity <em>Message</em>
          </h2>
          <p className="text-[1.05rem] leading-[1.85] text-white/52 max-w-[520px] mx-auto">
            Share what unity means to you and receive a personal message to carry
            into the world.
          </p>
        </div>

        {/* Card */}
        <div className="reveal mt-12 bg-gold/[0.035] border border-gold/16 rounded-xl p-10">
          <p className="text-[0.88rem] text-white/52 leading-[1.75] mb-7">
            Answer two questions — your message will be generated instantly.
          </p>

          <form onSubmit={generate}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
              <input
                className="gum-input"
                type="text"
                placeholder="Where are you from?"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                maxLength={60}
              />
              <input
                className="gum-input"
                type="text"
                placeholder="What does unity mean to you?"
                value={unity}
                onChange={(e) => setUnity(e.target.value)}
                maxLength={80}
              />
            </div>
            <button type="submit" className="btn-gold">
              Generate My Message →
            </button>
          </form>

          {/* Result */}
          {message && (
            <div className="mt-7 p-6 bg-gold/[0.06] border-l-2 border-gold rounded-r-md
              animate-fade-up">
              <p className="font-serif italic text-white leading-[1.65] mb-5"
                style={{ fontSize: "1.18rem" }}>
                &ldquo;{message}&rdquo;
              </p>
              <div className="flex gap-2 flex-wrap">
                {SHARE_PLATFORMS.map((p) => (
                  <button
                    key={p.key}
                    onClick={() => share(p.key)}
                    className="share-pill"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
