"use client";

import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { StaggerContainer } from "@/components/ui/AnimatedCounter";

export default function WellnessFormula() {
  return (
    <section
      id="wellness-formula"
      className="section-padding"
      style={{ background: "var(--cream-dark)" }}
    >
      <div className="container-main">
        <div className="text-center mb-12">
          <ScrollReveal>
            <p className="eyebrow mb-3">100% Ayurvedic — Our Wellness Formula</p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2
              className="font-heading text-2xl md:text-4xl font-semibold"
              style={{ color: "var(--charcoal)" }}
            >
              Shuddh Jadi-Bootiyon Ka Premium Mishran
            </h2>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Product Image */}
          <ScrollReveal direction="left">
            <div className="relative flex justify-center">
              <Image
                src="/images/product-hero.png"
                alt="Maha Rasendra Chudamani Ayurvedic Formulation"
                width={350}
                height={420}
                className="drop-shadow-xl"
                style={{ height: "auto" }}
              />
            </div>
          </ScrollReveal>

          {/* Formula Details */}
          <div>
            <StaggerContainer className="space-y-4 mb-8">
              {[
                { icon: "⛰️", name: "Shuddh Shilajit", desc: "Himalayan mineral resin" },
                { icon: "🌿", name: "Safed Musli", desc: "Traditional vitality herb" },
                { icon: "🌱", name: "Ashwagandha", desc: "Adaptogenic rasayan" },
              ].map((herb) => (
                <div
                  key={herb.name}
                  className="flex items-center gap-4 p-4 rounded-xl"
                  style={{
                    background: "var(--white)",
                    boxShadow: "var(--shadow-sm)",
                  }}
                >
                  <span className="text-3xl">{herb.icon}</span>
                  <div>
                    <h3 className="font-heading font-semibold text-lg">{herb.name}</h3>
                    <p className="text-sm" style={{ color: "var(--warm-gray)" }}>{herb.desc}</p>
                  </div>
                </div>
              ))}
            </StaggerContainer>

            <ScrollReveal delay={0.3}>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: "💪", text: "Strength & Stamina" },
                  { icon: "🧠", text: "Mental Calm" },
                  { icon: "❤️", text: "Vitality" },
                  { icon: "😴", text: "Better Sleep" },
                ].map((benefit) => (
                  <div
                    key={benefit.text}
                    className="flex items-center gap-2 text-sm font-medium p-3 rounded-lg"
                    style={{
                      background: "rgba(47, 79, 58, 0.08)",
                      color: "var(--forest-green)",
                    }}
                  >
                    <span>{benefit.icon}</span>
                    {benefit.text}
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
