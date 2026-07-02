"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import { StaggerContainer } from "@/components/ui/AnimatedCounter";

const steps = [
  {
    num: "1",
    icon: "☀️",
    title: "Subah & Shaam",
    desc: "1 capsule/scoop din mein 2 baar, khane ke baad",
  },
  {
    num: "2",
    icon: "🥛",
    title: "Garam Doodh Ya Paani",
    desc: "Garam doodh ya paani ke saath lein",
  },
  {
    num: "3",
    icon: "📅",
    title: "4-6 Hafte Lagatar",
    desc: "Lagatar 4-6 hafte istemal karein behtar anubhav ke liye",
  },
];

export default function HowToUse() {
  return (
    <section
      id="how-to-use"
      className="section-padding"
      style={{ background: "var(--cream-dark)" }}
    >
      <div className="container-main max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <ScrollReveal>
            <p className="eyebrow mb-3">Istemal Ka Tarika</p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2
              className="font-heading text-2xl md:text-4xl font-semibold"
              style={{ color: "var(--charcoal)" }}
            >
              Roz Ka Simple Routine
            </h2>
          </ScrollReveal>
        </div>

        <StaggerContainer
          className="grid grid-cols-1 md:grid-cols-3 gap-6 relative"
          staggerDelay={0.15}
        >
          {steps.map((step, i) => (
            <div key={step.num} className="relative text-center">
              {/* Connector line (hidden on mobile, shown on desktop) */}
              {i < steps.length - 1 && (
                <div
                  className="hidden md:block absolute top-12 left-[60%] w-[80%] h-0.5"
                  style={{
                    background: "var(--gold-primary)",
                    opacity: 0.3,
                  }}
                />
              )}

              {/* Step circle */}
              <div
                className="w-20 h-20 mx-auto rounded-full flex items-center justify-center text-3xl mb-4 relative z-10"
                style={{
                  background: "var(--white)",
                  border: "3px solid var(--gold-primary)",
                  boxShadow: "var(--shadow-gold)",
                }}
              >
                {step.icon}
              </div>

              {/* Number badge */}
              <div
                className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold z-20"
                style={{
                  background: "var(--gold-primary)",
                  color: "var(--white)",
                }}
              >
                {step.num}
              </div>

              <h3
                className="font-heading font-semibold text-lg mb-2"
                style={{ color: "var(--charcoal)" }}
              >
                {step.title}
              </h3>
              <p className="text-sm" style={{ color: "var(--warm-gray)" }}>
                {step.desc}
              </p>
            </div>
          ))}
        </StaggerContainer>

        {/* Safety note */}
        <ScrollReveal delay={0.4}>
          <div
            className="mt-10 p-5 rounded-xl text-sm"
            style={{
              background: "rgba(122, 46, 46, 0.06)",
              border: "1px solid rgba(122, 46, 46, 0.15)",
              color: "var(--warm-gray)",
            }}
          >
            ⚠️ Kisi bhi maujooda health condition ya medication ke saath istemal
            se pehle doctor se salah lein. Garbhavati/stanpan karane wali
            mahilaon aur 18 saal se kam umar ke logon ke liye nahi.
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
