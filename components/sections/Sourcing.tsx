"use client";

import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { StaggerContainer } from "@/components/ui/AnimatedCounter";

const trustPoints = [
  {
    icon: "⛰️",
    title: "Himalayan Region Se Sourced",
    desc: "Shilajit seedha Himalayan kshetr se prapt",
  },
  {
    icon: "🧪",
    title: "Lab Tested — Har Batch",
    desc: "Purity aur potency ke liye tested",
  },
  {
    icon: "🏭",
    title: "GMP-Certified Facility",
    desc: "International standards ke mutabik packed",
  },
  {
    icon: "🌿",
    title: "Traditional Ayurvedic Prakriya",
    desc: "Koi chemical processing nahi — shuddh paramparik vidhi",
  },
];

export default function Sourcing() {
  return (
    <section id="sourcing" className="relative overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/himalayan-landscape.png"
          alt="Himalayan mountains — source of Shilajit"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(26,26,26,0.7) 0%, rgba(26,26,26,0.85) 100%)",
          }}
        />
      </div>

      <div className="container-main section-padding relative z-10">
        <div className="text-center mb-12">
          <ScrollReveal>
            <p className="eyebrow mb-3" style={{ color: "var(--gold-shimmer)" }}>
              Shuddhata Ki Guarantee
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-heading text-2xl md:text-4xl font-semibold text-white">
              Shuddhata Jo Dikhti Hai
            </h2>
          </ScrollReveal>
        </div>

        <StaggerContainer
          className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl mx-auto"
          staggerDelay={0.12}
        >
          {trustPoints.map((point) => (
            <div
              key={point.title}
              className="p-5 rounded-xl transition-all duration-300 hover:-translate-y-1"
              style={{
                background: "rgba(255, 255, 255, 0.08)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
              }}
            >
              <span className="text-3xl block mb-3">{point.icon}</span>
              <h3 className="font-heading font-semibold text-lg text-white mb-1">
                {point.title}
              </h3>
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>
                {point.desc}
              </p>
            </div>
          ))}
        </StaggerContainer>

        <ScrollReveal delay={0.5}>
          <p
            className="text-xs text-center mt-8 italic"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            Certificates available on request — WhatsApp karein
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
