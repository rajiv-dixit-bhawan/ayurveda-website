"use client";

import { useRef, useEffect, useState } from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const phases = [
  {
    icon: "🔄",
    week: "Week 1-2",
    title: "Adjustment Phase",
    desc: "Sharir formula ke saath adjust hota hai. Aapko turant farak mehsoos nahi hoga — yeh normal hai.",
    color: "var(--warm-gray)",
  },
  {
    icon: "📈",
    week: "Week 3-4",
    title: "Building Phase",
    desc: "Rojana urja aur stamina mein dhire-dhire farak mehsoos ho sakta hai.",
    color: "var(--gold-primary)",
  },
  {
    icon: "✨",
    week: "Week 5-6+",
    title: "Results Phase",
    desc: "Lagatar istemal se behtar overall wellness experience. Isliye hum 3-month pack recommend karte hain.",
    color: "var(--forest-green)",
  },
];

export default function ResultsTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const timer = setTimeout(() => setProgress(100), 300);
          return () => clearTimeout(timer);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="results-timeline"
      className="section-padding"
      style={{ background: "var(--cream-bg)" }}
    >
      <div className="container-main max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <ScrollReveal>
            <p className="eyebrow mb-3">Kya Ummeed Rakhein</p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2
              className="font-heading text-2xl md:text-4xl font-semibold"
              style={{ color: "var(--charcoal)" }}
            >
              Ayurveda Mein Dhirj Zaroori Hai
            </h2>
          </ScrollReveal>
        </div>

        <div ref={ref} className="relative">
          {/* Progress bar (desktop) */}
          <div
            className="hidden md:block absolute top-[52px] left-0 right-0 h-1 rounded-full"
            style={{ background: "var(--cream-dark)" }}
          >
            <div
              className="h-full rounded-full transition-all duration-[2s] ease-out"
              style={{
                width: `${progress}%`,
                background: "var(--gradient-gold)",
              }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {phases.map((phase, i) => (
              <ScrollReveal key={phase.week} delay={0.1 + i * 0.15}>
                <div className="text-center relative">
                  {/* Phase icon */}
                  <div
                    className="w-24 h-24 mx-auto rounded-full flex items-center justify-center text-3xl mb-4 relative z-10"
                    style={{
                      background: "var(--white)",
                      border: `3px solid ${phase.color}`,
                      boxShadow: "var(--shadow-md)",
                    }}
                  >
                    {phase.icon}
                  </div>

                  <span
                    className="text-xs font-semibold px-3 py-1 rounded-full inline-block mb-2"
                    style={{
                      background: `${phase.color}15`,
                      color: phase.color,
                    }}
                  >
                    {phase.week}
                  </span>
                  <h3
                    className="font-heading font-semibold text-lg mb-2"
                    style={{ color: "var(--charcoal)" }}
                  >
                    {phase.title}
                  </h3>
                  <p className="text-sm" style={{ color: "var(--warm-gray)" }}>
                    {phase.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        <ScrollReveal delay={0.5}>
          <div
            className="mt-10 p-4 rounded-xl text-center text-sm"
            style={{
              background: "rgba(201, 123, 46, 0.06)",
              border: "1px solid rgba(201, 123, 46, 0.15)",
            }}
          >
            <p style={{ color: "var(--warm-gray)" }}>
              Har vyakti ka anubhav alag ho sakta hai. Yeh timeline paramparik
              istemal ke pattern par aadharit hai, guaranteed medical outcome
              nahi hai.
            </p>
            <a
              href="#pricing"
              className="inline-block mt-2 font-semibold text-sm"
              style={{ color: "var(--gold-primary)" }}
            >
              Isliye 3-month pack sabse popular hai →
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
