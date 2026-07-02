"use client";

import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { StaggerContainer } from "@/components/ui/AnimatedCounter";

const ingredients = [
  {
    icon: "⛰️",
    name: "Shilajit",
    image: "/images/shilajit.png",
    description:
      "Himalayan khaniz se prapt, fulvic acid se bharpur — paramparik roop se sharir ki urja aur sahansheelta ko sahara dene ke liye jaana jaata hai.",
    compounds: "Fulvic acid, Humic acid, 80+ minerals",
    tradition: "Rasayan (rejuvenation) in Charaka Samhita",
  },
  {
    icon: "🌿",
    name: "Safed Musli",
    image: "/images/safed-musli.png",
    description:
      "Ek paramparik Ayurvedic jadi-booti jo stamina aur shakti ko support karne ke liye sadiyon se istemal hoti hai.",
    compounds: "Saponins, Alkaloids",
    tradition: "Vajikaran (vitality) herbs mein shamil",
  },
  {
    icon: "🌱",
    name: "Ashwagandha",
    image: "/images/ashwagandha.png",
    description:
      "Ek adaptogen jo tanav (stress) kam karne aur sharir ki urja banaye rakhne mein madad karta hai — Ayurveda ke sabse jaane-mane rasayan herbs mein se ek.",
    compounds: "Withanolides, Alkaloids",
    tradition: "Balya (strength-giving) in Ayurvedic texts",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="section-padding"
      style={{ background: "var(--cream-bg)" }}
    >
      <div className="container-main">
        <div className="text-center mb-12">
          <ScrollReveal>
            <p className="eyebrow mb-3">Har Ingredient Ka Kaam</p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2
              className="font-heading text-2xl md:text-4xl font-semibold"
              style={{ color: "var(--charcoal)" }}
            >
              Yeh Kaise Kaam Karta Hai
            </h2>
          </ScrollReveal>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6" staggerDelay={0.15}>
          {ingredients.map((herb) => (
            <div
              key={herb.name}
              className="card group overflow-hidden"
              style={{ background: "var(--white)" }}
            >
              {/* Herb Image */}
              <div
                className="relative h-48 -mx-6 -mt-6 mb-5 overflow-hidden"
                style={{ background: "var(--cream-dark)" }}
              >
                <Image
                  src={herb.image}
                  alt={herb.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div
                  className="absolute bottom-3 left-3 px-3 py-1.5 rounded-full text-sm font-semibold flex items-center gap-1.5"
                  style={{
                    background: "rgba(255,255,255,0.92)",
                    backdropFilter: "blur(8px)",
                    color: "var(--forest-green)",
                  }}
                >
                  <span>{herb.icon}</span>
                  {herb.name}
                </div>
              </div>

              {/* Content */}
              <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--warm-gray)" }}>
                {herb.description}
              </p>

              <div className="space-y-2">
                <div
                  className="text-xs p-2.5 rounded-lg"
                  style={{ background: "rgba(201, 123, 46, 0.06)" }}
                >
                  <span className="font-semibold" style={{ color: "var(--gold-primary)" }}>
                    Key Compounds:
                  </span>{" "}
                  <span style={{ color: "var(--warm-gray)" }}>{herb.compounds}</span>
                </div>
                <div
                  className="text-xs p-2.5 rounded-lg"
                  style={{ background: "rgba(47, 79, 58, 0.06)" }}
                >
                  <span className="font-semibold" style={{ color: "var(--forest-green)" }}>
                    Traditional Use:
                  </span>{" "}
                  <span style={{ color: "var(--warm-gray)" }}>{herb.tradition}</span>
                </div>
              </div>
            </div>
          ))}
        </StaggerContainer>

        <ScrollReveal delay={0.4}>
          <p
            className="text-xs italic text-center mt-8 max-w-2xl mx-auto"
            style={{ color: "var(--warm-gray)" }}
          >
            In herbs ke ingredient-level benefits ka ullekh paramparik Ayurvedic
            upyog ke aadhar par hai, clinical medical claims ke roop mein nahi.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
