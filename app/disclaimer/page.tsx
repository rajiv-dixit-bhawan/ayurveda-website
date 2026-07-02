import Header from "@/components/sections/Header";
import Footer from "@/components/sections/Footer";

export default function Disclaimer() {
  return (
    <>
      <Header />
      <main className="pt-24 pb-16 min-h-[70vh]">
        <div className="container-main max-w-3xl mx-auto py-12">
          <h1 className="font-heading text-3xl font-bold mb-8" style={{ color: "var(--charcoal)" }}>
            Ayurvedic Disclaimer
          </h1>
          <div className="space-y-6 text-sm leading-relaxed" style={{ color: "var(--warm-gray)" }}>
            <p>
              Rajiv Dixit Ayurveda Centre products and wellness guidance are rooted in traditional Ayurvedic principles and texts. These formulations have not been evaluated by modern medical bodies (such as the CDSCO, FDA, or WHO) as certified medical cures for specific pathological conditions or diseases.
            </p>
            <p>
              <strong>1. Not a Substitute for Professional Medical Advice:</strong>
              <br />
              The information, content, and products provided on this website are for wellness purposes only. They are not intended to diagnose, treat, cure, or prevent any medical condition or disease. Always consult with a qualified physician or healthcare professional before starting any new wellness program or dietary supplement, especially if you have pre-existing health conditions or are taking prescription medications.
            </p>
            <p>
              <strong>2. Individual Results Vary:</strong>
              <br />
              Ayurveda operates on the concept of individual body constitution (Prakriti). Therefore, results obtained from our formulation, Maha Rasendra Chudamani, may vary significantly from person to person. A minimum of 4-6 weeks of consistent use, alongside a healthy lifestyle, is recommended to experience full Ayurvedic benefits.
            </p>
            <p>
              <strong>3. Age Eligibility:</strong>
              <br />
              Maha Rasendra Chudamani is formulated exclusively for adult males aged 18 years and older. It is not intended for use by minors (under 18) or females.
            </p>
            <p>
              <strong>4. Sourcing & Purity:</strong>
              <br />
              Our ingredients are sourced from natural habitats, including the Himalayan region, and manufactured under GMP guidelines. However, if you experience any discomfort or adverse reactions, please discontinue use immediately and consult a doctor.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
