import Header from "@/components/sections/Header";
import Footer from "@/components/sections/Footer";

export default function RefundCodPolicy() {
  return (
    <>
      <Header />
      <main className="pt-24 pb-16 min-h-[70vh]">
        <div className="container-main max-w-3xl mx-auto py-12">
          <h1 className="font-heading text-3xl font-bold mb-8" style={{ color: "var(--charcoal)" }}>
            Refund & COD Policy
          </h1>
          <div className="space-y-6 text-sm leading-relaxed" style={{ color: "var(--warm-gray)" }}>
            <p>
              We want to ensure a transparent, trustworthy, and premium ordering experience for all our valued customers. Please read our guidelines regarding Cash on Delivery (COD) orders and refunds.
            </p>
            <p>
              <strong>1. Cash on Delivery (COD) Terms:</strong>
              <br />
              - We offer free shipping on COD orders across India (excluding Bihar).
              <br />
              - After placing an order online, our team will contact you via WhatsApp or phone call to verify and confirm your address.
              <br />
              - Once confirmed, orders are dispatched within 24-48 hours. Please ensure someone is available at the address to pay and receive the package.
            </p>
            <p>
              <strong>2. Discreet Packaging:</strong>
              <br />
              To respect your privacy, all orders are shipped in sealed, completely plain, and unmarked packaging. There are no descriptions of the product contents on the outside label.
            </p>
            <p>
              <strong>3. Return & Damage Policy:</strong>
              <br />
              - Due to the nature of wellness products, we cannot accept returns of opened or used bottles.
              <br />
              - If you receive a damaged package or broken seal, please contact us within 7 days of delivery at rajivdixitayurveda2026@gmail.com with photos of the package. We will dispatch a replacement free of charge.
            </p>
            <p>
              <strong>4. Cancellation Policy:</strong>
              <br />
              Orders can be cancelled before they are confirmed and dispatched. Once shipped, cancellations are not permitted. Repeated refusal of COD orders at delivery may result in restrictions on future orders.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
