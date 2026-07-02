"use client";

import { useState, useEffect, useCallback } from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const testimonials = [
  {
    name: "Ravi S.",
    location: "Lucknow",
    text: "3 month se istemal kar raha hoon, energy level mein bahut farak aaya hai. Bahut accha product.",
    stars: 5,
  },
  {
    name: "Prakash M.",
    location: "Jaipur",
    text: "Pehle bahut try kiya, yeh sach mein kaam karta hai. Natural hai toh koi side effect bhi nahi.",
    stars: 5,
  },
  {
    name: "Suresh K.",
    location: "Delhi",
    text: "WhatsApp par salah li, phir order kiya. Team bahut helpful hai. Product quality bhi acchi hai.",
    stars: 5,
  },
  {
    name: "Anil T.",
    location: "Pune",
    text: "6 month ka pack liya, ab tak ka anubhav bahut accha hai. Packaging bhi discreet thi.",
    stars: 5,
  },
  {
    name: "Manoj R.",
    location: "Hyderabad",
    text: "Delivery time par aayi. COD se order kiya tha toh trust bana. Ab regular use kar raha hoon.",
    stars: 5,
  },
];

export default function CustomerStories() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section
      id="customer-stories"
      className="section-padding"
      style={{ background: "var(--cream-bg)" }}
    >
      <div className="container-main max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <ScrollReveal>
            <p className="eyebrow mb-3">Hamare Sammanit Grahak</p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2
              className="font-heading text-2xl md:text-4xl font-semibold"
              style={{ color: "var(--charcoal)" }}
            >
              Hamare Grahakon Ki Awaaz
            </h2>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.2}>
          {/* Carousel */}
          <div className="relative overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {testimonials.map((t, i) => (
                <div key={i} className="w-full flex-shrink-0 px-4">
                  <div
                    className="p-6 md:p-8 rounded-2xl text-center max-w-lg mx-auto"
                    style={{
                      background: "var(--white)",
                      boxShadow: "var(--shadow-lg)",
                    }}
                  >
                    {/* Avatar */}
                    <div
                      className="w-16 h-16 mx-auto rounded-full flex items-center justify-center text-2xl font-bold mb-4"
                      style={{
                        background: "var(--gradient-gold)",
                        color: "var(--white)",
                      }}
                    >
                      {t.name[0]}
                    </div>

                    {/* Stars */}
                    <div className="flex justify-center gap-1 mb-4">
                      {Array.from({ length: t.stars }).map((_, j) => (
                        <span key={j} className="text-lg" style={{ color: "var(--gold-primary)" }}>
                          ★
                        </span>
                      ))}
                    </div>

                    {/* Quote */}
                    <p
                      className="text-base md:text-lg italic mb-4 leading-relaxed"
                      style={{ color: "var(--charcoal)" }}
                    >
                      &ldquo;{t.text}&rdquo;
                    </p>

                    {/* Name */}
                    <p className="font-semibold" style={{ color: "var(--charcoal)" }}>
                      {t.name}
                    </p>
                    <p className="text-sm" style={{ color: "var(--warm-gray)" }}>
                      {t.location}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className="w-2.5 h-2.5 rounded-full transition-all duration-300"
                  style={{
                    background:
                      i === current ? "var(--gold-primary)" : "var(--cream-dark)",
                    transform: i === current ? "scale(1.3)" : "scale(1)",
                  }}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <p
            className="text-xs text-center mt-6 italic"
            style={{ color: "var(--warm-gray)" }}
          >
            Yeh sab verified grahak hain — paid reviews nahi.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
