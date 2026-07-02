"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import { getWhatsAppUrl } from "@/lib/constants";

const comparisons = [
  { label: "Approach", us: "Sharir ko andar se sahara", them: "Turant, temporary asar" },
  { label: "Ingredients", us: "Shuddh jadi-bootiyan", them: "Chemical stimulants" },
  { label: "Long-term use", us: "Rasayan tradition", them: "Dependency ka risk" },
  { label: "Side effects", us: "Paramparik roop se safe*", them: "Aksar reported" },
  { label: "Manufacturing", us: "GMP-certified facility", them: "Unregulated markets" },
  { label: "Transparency", us: "Lab-tested, herb sourced", them: "Unknown origin" },
];

export default function TraditionalDifference() {
  return (
    <section
      id="traditional-difference"
      className="section-padding"
      style={{ background: "var(--cream-dark)" }}
    >
      <div className="container-main max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <ScrollReveal>
            <p className="eyebrow mb-3">Fark Samjhein</p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2
              className="font-heading text-2xl md:text-4xl font-semibold"
              style={{ color: "var(--charcoal)" }}
            >
              Traditional Ayurveda vs Quick-Fix Options
            </h2>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.2}>
          <div className="overflow-x-auto rounded-2xl" style={{ boxShadow: "var(--shadow-lg)" }}>
            <table className="w-full min-w-[500px]">
              <thead>
                <tr>
                  <th
                    className="p-4 text-left text-sm font-semibold"
                    style={{ background: "var(--cream-bg)", color: "var(--warm-gray)" }}
                  ></th>
                  <th
                    className="p-4 text-left text-sm font-semibold"
                    style={{
                      background: "rgba(201, 123, 46, 0.08)",
                      color: "var(--gold-primary)",
                    }}
                  >
                    ✅ Rajiv Dixit Ayurveda
                  </th>
                  <th
                    className="p-4 text-left text-sm font-semibold"
                    style={{
                      background: "rgba(107, 94, 80, 0.06)",
                      color: "var(--warm-gray)",
                    }}
                  >
                    ❌ Synthetic Quick-Fix
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisons.map((row, i) => (
                  <tr
                    key={row.label}
                    style={{
                      background: i % 2 === 0 ? "var(--white)" : "var(--cream-bg)",
                    }}
                  >
                    <td className="p-4 text-sm font-semibold" style={{ color: "var(--charcoal)" }}>
                      {row.label}
                    </td>
                    <td className="p-4 text-sm" style={{ color: "var(--forest-green)" }}>
                      {row.us}
                    </td>
                    <td
                      className="p-4 text-sm"
                      style={{ color: "var(--warm-gray)", opacity: 0.7 }}
                    >
                      {row.them}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.35}>
          <p className="text-xs italic mt-4" style={{ color: "var(--warm-gray)" }}>
            *Kisi bhi naye supplement ki tarah, doctor se salah lekar hi shuru
            karein.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.4}>
          <div className="text-center mt-8">
            <p
              className="font-semibold mb-3"
              style={{ color: "var(--charcoal)" }}
            >
              Sahi choice karein — Ayurveda par bharosa karein
            </p>
            <a
              href={getWhatsAppUrl("expert")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp inline-flex"
              id="comparison-whatsapp-cta"
            >
              💬 WhatsApp Par Baat Karein
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
