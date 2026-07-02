"use client";

import { useState } from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const faqs = [
  {
    q: "Kya yeh product 100% Ayurvedic hai?",
    a: "Haan, hamara mishran shuddh jadi-bootiyon jaise Shilajit, Safed Musli aur Ashwagandha se taiyaar kiya gaya hai. Koi chemical ya synthetic ingredient nahi hai.",
  },
  {
    q: "Cash on Delivery available hai kya?",
    a: "Ji haan, pure Bharat mein COD upalabdh hai. Delivery ke waqt payment karein.",
  },
  {
    q: "Order kitne din mein milega?",
    a: "24-48 ghante mein dispatch, aapke shehar tak 3-6 din. Har step ki update WhatsApp par milegi.",
  },
  {
    q: "Kya packaging private hoti hai?",
    a: "Bilkul. Sealed aur discreet packaging mein bheja jata hai. Bahar se kisi ko pata nahi chalega kya hai andar.",
  },
  {
    q: "Kitne din tak istemal karna chahiye?",
    a: "Best anubhav ke liye 4-6 hafte lagatar istemal ki salah di jaati hai. Isliye 3-month pack sabse popular hai.",
  },
  {
    q: "Kya isse koi bimari theek hoti hai?",
    a: "Yeh ek Ayurvedic wellness formulation hai jo paramparik roop se strength, stamina aur vitality support karne ke liye istemal hota hai. Yeh koi pramanit medical cure nahi hai. Kisi bhi health condition ke liye doctor se salah zaroor lein.",
  },
  {
    q: "Kya yeh 18 saal se kam umar ke logon ke liye hai?",
    a: "Nahi, yeh product sirf 18+ vayask purushon ke liye hai.",
  },
  {
    q: "Return / refund policy kya hai?",
    a: "Hamare refund aur COD policy ki poori jaankari ke liye neeche footer mein link dekhein, ya WhatsApp par poochhein.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="section-padding"
      style={{ background: "var(--cream-dark)" }}
    >
      <div className="container-main max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <ScrollReveal>
            <p className="eyebrow mb-3">Aksar Poochhe Jaane Wale Sawaal</p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2
              className="font-heading text-2xl md:text-4xl font-semibold"
              style={{ color: "var(--charcoal)" }}
            >
              Aapke Sawaal, Hamare Jawaab
            </h2>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.2}>
          <div className="space-y-3">
            {faqs.map((faq, i) => {
              const isOpen = openIndex === i;
              return (
                <div
                  key={i}
                  className="rounded-xl overflow-hidden transition-all duration-300"
                  style={{
                    background: "var(--white)",
                    boxShadow: isOpen ? "var(--shadow-md)" : "var(--shadow-sm)",
                    border: isOpen ? "1px solid var(--gold-primary)" : "1px solid transparent",
                  }}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="w-full flex items-center justify-between p-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span
                      className="font-semibold text-sm md:text-base pr-4"
                      style={{
                        color: isOpen ? "var(--gold-primary)" : "var(--charcoal)",
                      }}
                    >
                      {faq.q}
                    </span>
                    <span
                      className="text-xl flex-shrink-0 transition-transform duration-300"
                      style={{
                        color: "var(--gold-primary)",
                        transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                      }}
                    >
                      +
                    </span>
                  </button>
                  <div
                    className="overflow-hidden transition-all duration-300"
                    style={{
                      maxHeight: isOpen ? "200px" : "0px",
                      opacity: isOpen ? 1 : 0,
                    }}
                  >
                    <p
                      className="px-5 pb-5 text-sm leading-relaxed"
                      style={{ color: "var(--warm-gray)" }}
                    >
                      {faq.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
