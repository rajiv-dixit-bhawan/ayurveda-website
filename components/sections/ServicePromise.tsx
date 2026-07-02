"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import { StaggerContainer } from "@/components/ui/AnimatedCounter";

const promises = [
  { icon: "💵", title: "COD Available", desc: "Poore Bharat mein" },
  { icon: "💬", title: "WhatsApp Support", desc: "9am-9pm, 7 days" },
  { icon: "🔒", title: "Privacy Protected", desc: "Discreet packaging" },
  { icon: "🚚", title: "Fast Dispatch", desc: "24-48 ghante mein" },
];

export default function ServicePromise() {
  return (
    <section
      id="service-promise"
      className="py-12 md:py-16"
      style={{ background: "var(--cream-bg)" }}
    >
      <div className="container-main">
        <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-4" staggerDelay={0.1}>
          {promises.map((p) => (
            <div
              key={p.title}
              className="text-center p-5 rounded-xl transition-all duration-300 hover:-translate-y-1"
              style={{
                background: "var(--white)",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              <span className="text-3xl block mb-2">{p.icon}</span>
              <h3 className="font-semibold text-sm mb-0.5" style={{ color: "var(--charcoal)" }}>
                {p.title}
              </h3>
              <p className="text-xs" style={{ color: "var(--warm-gray)" }}>
                {p.desc}
              </p>
            </div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
