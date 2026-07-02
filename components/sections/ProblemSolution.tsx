"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import { StaggerContainer } from "@/components/ui/AnimatedCounter";
import { getWhatsAppUrl } from "@/lib/constants";

export default function ProblemSolution() {
  return (
    <section
      id="problem-solution"
      className="section-padding mandala-bg"
      style={{ background: "var(--cream-bg)" }}
    >
      <div className="container-main text-center max-w-3xl mx-auto">
        <ScrollReveal>
          <p className="eyebrow mb-4 font-hindi" lang="hi">
            समस्या और समाधान
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2
            className="font-heading text-2xl md:text-4xl font-bold mb-6 font-hindi leading-snug"
            style={{ color: "var(--charcoal)" }}
            lang="hi"
          >
            उम्र के साथ कम होती ताकत और स्टैमिना
            <br className="hidden md:block" />
            को फिर से जगाएं!
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <p
            className="text-base md:text-lg mb-10 leading-relaxed font-hindi"
            style={{ color: "var(--warm-gray)" }}
            lang="hi"
          >
            रोज़ की भाग-दौड़ और बदलती जीवनशैली का असर आपकी ऊर्जा पर पड़ सकता
            है। आयुर्वेदिक फॉर्मूले से पारंपरिक रूप से सपोर्ट पाएं:
          </p>
        </ScrollReveal>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
          {[
            { icon: "💪", text: "ताकत और स्टैमिना" },
            { icon: "🏃", text: "शारीरिक सहनशीलता" },
            { icon: "⚡", text: "उत्साह और ऊर्जा" },
            { icon: "🌿", text: "संपूर्ण आयुर्वेदिक वेलनेस" },
          ].map((item) => (
            <div
              key={item.text}
              className="flex items-center gap-3 p-4 rounded-xl text-left"
              style={{
                background: "var(--white)",
                borderLeft: "4px solid var(--gold-primary)",
                boxShadow: "var(--shadow-sm)",
              }}
              lang="hi"
            >
              <span className="text-2xl">{item.icon}</span>
              <span className="font-semibold font-hindi">{item.text}</span>
            </div>
          ))}
        </StaggerContainer>

        <ScrollReveal delay={0.3}>
          <p
            className="text-xs italic mb-8 font-hindi"
            style={{ color: "var(--warm-gray)" }}
            lang="hi"
          >
            *यह उत्पाद आयुर्वेदिक पद्धति पर आधारित है और किसी बीमारी का
            प्रमाणित इलाज नहीं है। किसी भी स्वास्थ्य समस्या के लिए डॉक्टर से
            सलाह लें।
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.35}>
          <a
            href={getWhatsAppUrl("problem")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp inline-flex"
            id="problem-whatsapp-cta"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            अभी WhatsApp पर सलाह लें
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
