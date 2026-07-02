import Header from "@/components/sections/Header";
import Footer from "@/components/sections/Footer";

export default function PrivacyPolicy() {
  return (
    <>
      <Header />
      <main className="pt-24 pb-16 min-h-[70vh]">
        <div className="container-main max-w-3xl mx-auto py-12">
          <h1 className="font-heading text-3xl font-bold mb-8" style={{ color: "var(--charcoal)" }}>
            Privacy Policy
          </h1>
          <div className="space-y-6 text-sm leading-relaxed" style={{ color: "var(--warm-gray)" }}>
            <p>
              At Rajiv Dixit Ayurveda Centre, we respect your privacy and are committed to protecting the personal data you share with us. This Privacy Policy details how we collect, use, store, and secure your information.
            </p>
            <p>
              <strong>1. Information We Collect:</strong>
              <br />
              When you visit our website, submit an order, or engage in a WhatsApp consultation, we may collect:
              <br />
              - Name, contact number (WhatsApp), shipping address, and age group.
              <br />
              - Device information, IP address, and interaction data via tracking scripts (Meta Pixel, Google Analytics).
            </p>
            <p>
              <strong>2. How We Use Your Data:</strong>
              <br />
              - To confirm and fulfill Cash on Delivery (COD) orders.
              <br />
              - To provide personalized Ayurvedic wellness advice over WhatsApp.
              <br />
              - To optimize our marketing campaigns and retarget interested users (Meta Pixel).
              <br />
              - To send delivery updates and re-order reminders.
            </p>
            <p>
              <strong>3. Third-Party Sharing:</strong>
              <br />
              We do not sell or lease your personal information. Your details are shared only with trusted delivery partners (for shipping) and marketing platforms (such as Meta) under strict data protection protocols.
            </p>
            <p>
              <strong>4. Data Security & Storage:</strong>
              <br />
              We implement industry-standard encryption and security measures to protect your information. Address details are stored securely and used strictly for shipping purposes.
            </p>
            <p>
              <strong>5. Contact Us:</strong>
              <br />
              If you wish to update or request the deletion of your personal details, please contact us at: rajivdixitayurveda2026@gmail.com.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
