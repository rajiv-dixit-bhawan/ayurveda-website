"use client";

import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import ScrollReveal from "@/components/ui/ScrollReveal";

const stats = [
  { value: 1990, label: "Se Sewa Mein", prefix: "", suffix: "" },
  { value: 35, label: "Saal Ka Anubhav", suffix: "+" },
  { value: 0, label: "Pan-India COD Delivery", display: "🇮🇳" },
  { value: 0, label: "WhatsApp Par Expert Salah", display: "💬" },
];

export default function TrustCounters() {
  return (
    <section
      id="trust-counters"
      className="py-10 md:py-14"
      style={{ background: "var(--gradient-section-alt)" }}
    >
      <div className="container-main">
        <ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-center">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div
                  className="font-heading text-3xl md:text-4xl font-bold mb-1"
                  style={{ color: "var(--gold-shimmer)" }}
                >
                  {stat.display ? (
                    <span className="text-4xl">{stat.display}</span>
                  ) : (
                    <AnimatedCounter
                      end={stat.value}
                      suffix={stat.suffix || ""}
                      prefix={stat.prefix || ""}
                    />
                  )}
                </div>
                <p
                  className="text-xs md:text-sm font-medium"
                  style={{ color: "rgba(255,255,255,0.75)" }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
