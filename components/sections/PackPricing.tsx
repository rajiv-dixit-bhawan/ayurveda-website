"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import { StaggerContainer } from "@/components/ui/AnimatedCounter";
import { PRICING } from "@/lib/constants";
import { useCurrency } from "@/components/CurrencyContext";

const packs = [
  { key: "single" as const, highlight: false },
  { key: "three" as const, highlight: true },
  { key: "six" as const, highlight: false },
];

export default function PackPricing() {
  const { formatPrice } = useCurrency();

  return (
    <section
      id="pricing"
      className="section-padding"
      style={{ background: "var(--cream-bg)" }}
    >
      <div className="container-main">
        <div className="text-center mb-12">
          <ScrollReveal>
            <p className="eyebrow mb-3">Apna Pack Chunein</p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2
              className="font-heading text-2xl md:text-4xl font-semibold"
              style={{ color: "var(--charcoal)" }}
            >
              Zyada Bachat, Behtar Consistency
            </h2>
          </ScrollReveal>
        </div>

        <StaggerContainer
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto items-stretch"
          staggerDelay={0.12}
        >
          {packs.map(({ key, highlight }) => {
            const pack = PRICING[key];
            return (
              <div
                key={key}
                className={`relative rounded-2xl p-6 md:p-8 flex flex-col ${
                  highlight ? "md:-mt-4 md:mb-[-16px]" : ""
                }`}
                style={{
                  background: "var(--white)",
                  border: highlight
                    ? "2px solid var(--gold-primary)"
                    : "1px solid rgba(201,123,46,0.15)",
                  boxShadow: highlight
                    ? "var(--shadow-cta)"
                    : "var(--shadow-md)",
                  transform: highlight ? "scale(1.02)" : "scale(1)",
                }}
              >
                {/* Popular badge */}
                {highlight && (
                  <div
                    className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold animate-pulse-glow"
                    style={{
                      background: "var(--gold-primary)",
                      color: "var(--white)",
                    }}
                  >
                    ★ MOST POPULAR
                  </div>
                )}

                {/* Tag */}
                <p
                  className="text-xs font-semibold uppercase tracking-widest mb-1"
                  style={{
                    color: highlight ? "var(--gold-primary)" : "var(--warm-gray)",
                  }}
                >
                  {pack.tag}
                </p>

                {/* Duration */}
                <h3
                  className="font-heading text-xl font-bold mb-4"
                  style={{ color: "var(--charcoal)" }}
                >
                  {pack.label}
                </h3>

                {/* Price */}
                <div className="mb-1">
                  <span
                    className="font-heading text-3xl md:text-4xl font-bold"
                    style={{ color: highlight ? "var(--gold-primary)" : "var(--charcoal)" }}
                  >
                    {formatPrice(pack.price, (pack as any).usdPrice)}
                  </span>
                </div>

                {key !== "single" && (
                  <p className="text-sm mb-2" style={{ color: "var(--warm-gray)" }}>
                    {formatPrice(pack.perMonth, (pack as any).usdPerMonth)}/month
                  </p>
                )}

                <p
                  className="text-sm font-semibold mb-5 px-3 py-1 rounded-full inline-block self-start"
                  style={{
                    background: "rgba(74, 124, 92, 0.1)",
                    color: "var(--forest-green)",
                  }}
                >
                  Save {formatPrice(pack.savings, (pack as any).usdSavings)}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6 flex-1">
                  {pack.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm"
                      style={{ color: "var(--warm-gray)" }}
                    >
                      <span style={{ color: "var(--gold-primary)" }}>✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href="#order-form"
                  className={highlight ? "btn-primary w-full text-center" : "btn-outline w-full text-center"}
                  id={`pricing-${key}-cta`}
                >
                  {highlight ? "Order Now — Popular" : "Order Now"}
                </a>
              </div>
            );
          })}
        </StaggerContainer>

        <ScrollReveal delay={0.4}>
          <div className="text-center mt-8 space-y-2">
            <p className="text-sm" style={{ color: "var(--warm-gray)" }}>
              💡 Ayurvedic formulation consistent, multi-week use se best
              experience dete hain — isliye 3-month pack recommend kiya jata
              hai.
            </p>
            <p className="text-sm" style={{ color: "var(--warm-gray)" }}>
              📦 Sabhi orders COD available &nbsp;|&nbsp; 🔒 100% discreet
              packaging
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
