"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import { StaggerContainer } from "@/components/ui/AnimatedCounter";

const steps = [
  {
    num: "1",
    icon: "📋",
    title: "Order Confirm",
    desc: "WhatsApp par turant confirmation message",
  },
  {
    num: "2",
    icon: "📦",
    title: "24-48hr Dispatch",
    desc: "Sealed, discreet packaging mein",
  },
  {
    num: "3",
    icon: "🚚",
    title: "3-6 Din Delivery",
    desc: "Aapke shehar tak, pure Bharat mein",
  },
  {
    num: "4",
    icon: "💵",
    title: "Pay on Delivery",
    desc: "Cash COD — delivery par payment",
  },
];

export default function OrderJourney() {
  return (
    <section
      id="order-journey"
      className="section-padding"
      style={{ background: "var(--cream-dark)" }}
    >
      <div className="container-main max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <ScrollReveal>
            <p className="eyebrow mb-3">Order Ke Baad</p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2
              className="font-heading text-2xl md:text-4xl font-semibold"
              style={{ color: "var(--charcoal)" }}
            >
              Order Ke Baad Kya Hota Hai
            </h2>
          </ScrollReveal>
        </div>

        <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6" staggerDelay={0.12}>
          {steps.map((step, i) => (
            <div key={step.num} className="relative text-center">
              {/* Connector arrow */}
              {i < steps.length - 1 && (
                <div
                  className="hidden md:block absolute top-10 right-0 translate-x-1/2 text-lg z-20"
                  style={{ color: "var(--gold-primary)" }}
                >
                  →
                </div>
              )}

              <div
                className="w-20 h-20 mx-auto rounded-2xl flex items-center justify-center text-3xl mb-3 relative"
                style={{
                  background: "var(--white)",
                  boxShadow: "var(--shadow-md)",
                }}
              >
                {step.icon}
                <span
                  className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{
                    background: "var(--gold-primary)",
                    color: "var(--white)",
                  }}
                >
                  {step.num}
                </span>
              </div>

              <h3
                className="font-semibold text-sm mb-1"
                style={{ color: "var(--charcoal)" }}
              >
                {step.title}
              </h3>
              <p className="text-xs" style={{ color: "var(--warm-gray)" }}>
                {step.desc}
              </p>
            </div>
          ))}
        </StaggerContainer>

        <ScrollReveal delay={0.5}>
          <p
            className="text-center text-sm mt-8 font-medium"
            style={{ color: "var(--forest-green)" }}
          >
            📱 Har step par WhatsApp update milega
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
