"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";

export default function InspiredBy() {
  return (
    <section
      id="inspired-by"
      className="section-padding"
      style={{ background: "var(--cream-dark)" }}
    >
      <div className="container-main text-center max-w-2xl mx-auto">
        <ScrollReveal>
          <p className="eyebrow mb-4">Prerna Ke Strot</p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="mb-6">
            <div
              className="w-28 h-28 md:w-36 md:h-36 mx-auto rounded-full flex items-center justify-center text-5xl md:text-6xl"
              style={{
                border: "3px solid var(--gold-primary)",
                boxShadow: "var(--shadow-gold)",
                background: "var(--cream-bg)",
              }}
            >
              🕉️
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <h2
            className="font-heading text-2xl md:text-3xl font-semibold mb-4"
            style={{ color: "var(--charcoal)" }}
          >
            Swargiya Rajiv Dixit Ji
          </h2>
          <p
            className="text-base md:text-lg italic leading-relaxed"
            style={{ color: "var(--warm-gray)" }}
          >
            &ldquo;Unke vicharon se prerit, pramaanik Ayurvedic paramparaon ko
            aage badhate hue.&rdquo;
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
