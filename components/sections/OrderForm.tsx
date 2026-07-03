"use client";

import { useState, FormEvent } from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { PRICING } from "@/lib/constants";
import { useCurrency } from "@/components/CurrencyContext";

type PackKey = "single" | "three" | "six";

export default function OrderForm() {
  const [selectedPack, setSelectedPack] = useState<PackKey>("three");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    age: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { currency, formatPrice } = useCurrency();

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = "Naam zaroori hai";
    if (!/^[6-9]\d{9}$/.test(formData.phone)) errs.phone = "Valid 10-digit number daalein";
    if (!formData.address.trim()) errs.address = "Address zaroori hai";
    if (!formData.age) errs.age = "Age group chunein";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const selectedPrice = PRICING[selectedPack].price;
  const selectedUsdPrice = PRICING[selectedPack].usdPrice;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    
    if (validate()) {
      setIsSubmitting(true);
      try {
        const response = await fetch("/api/submit-order", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: formData.name,
            phone: formData.phone,
            address: formData.address,
            age: formData.age,
            selectedPack,
            price: currency === "USD" ? selectedUsdPrice : selectedPrice,
            currency,
          }),
        });

        const data = await response.json();
        
        if (response.ok) {
          setSubmitted(true);
        } else {
          setSubmitError(data.error || "Order complete nahi ho saka. Kripya dobara try karein.");
        }
      } catch (err) {
        setSubmitError("Network problem. Kripya internet check karein aur dobara try karein.");
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  if (submitted) {
    return (
      <section
        id="order-form"
        className="section-padding"
        style={{ background: "var(--cream-dark)" }}
      >
        <div className="container-main max-w-lg mx-auto text-center">
          <div
            className="p-10 rounded-2xl"
            style={{
              background: "var(--white)",
              boxShadow: "var(--shadow-xl)",
            }}
          >
            <div className="text-6xl mb-4">✅</div>
            <h2
              className="font-heading text-2xl font-bold mb-3"
              style={{ color: "var(--forest-green)" }}
            >
              Order Confirm!
            </h2>
            <p style={{ color: "var(--warm-gray)" }}>
              WhatsApp par confirmation message aa rahi hai.
              <br />
              Hamari team jald hi aapse sampark karegi.
            </p>
            <p
              className="mt-4 text-sm font-semibold"
              style={{ color: "var(--gold-primary)" }}
            >
              📱 +91 8409044841
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="order-form"
      className="section-padding"
      style={{ background: "var(--cream-dark)" }}
    >
      <div className="container-main max-w-xl mx-auto">
        <div className="text-center mb-8">
          <ScrollReveal>
            <p className="eyebrow mb-3">Apna Order Place Karein</p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2
              className="font-heading text-2xl md:text-3xl font-semibold"
              style={{ color: "var(--charcoal)" }}
            >
              Muft Salah & Cash On Delivery
            </h2>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.2}>
          <form
            onSubmit={handleSubmit}
            className="p-6 md:p-8 rounded-2xl space-y-5"
            style={{
              background: "var(--white)",
              border: "1px solid rgba(201,123,46,0.15)",
              boxShadow: "var(--shadow-xl)",
            }}
          >
            {/* Name */}
            <div>
              <label
                htmlFor="order-name"
                className="block text-sm font-semibold mb-1.5"
                style={{ color: "var(--charcoal)" }}
              >
                Full Name *
              </label>
              <input
                id="order-name"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                style={{
                  background: "var(--cream-bg)",
                  border: errors.name ? "2px solid var(--maroon-deep)" : "2px solid transparent",
                  color: "var(--charcoal)",
                }}
                onFocus={(e) => (e.target.style.borderColor = "var(--gold-primary)")}
                onBlur={(e) => (e.target.style.borderColor = errors.name ? "var(--maroon-deep)" : "transparent")}
                placeholder="Aapka poora naam"
              />
              {errors.name && (
                <p className="text-xs mt-1" style={{ color: "var(--maroon-deep)" }}>
                  {errors.name}
                </p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label
                htmlFor="order-phone"
                className="block text-sm font-semibold mb-1.5"
                style={{ color: "var(--charcoal)" }}
              >
                WhatsApp Number *
              </label>
              <div className="relative">
                <span
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-medium"
                  style={{ color: "var(--warm-gray)" }}
                >
                  +91
                </span>
                <input
                  id="order-phone"
                  type="tel"
                  maxLength={10}
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value.replace(/\D/g, "") })
                  }
                  className="w-full pl-12 pr-10 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                  style={{
                    background: "var(--cream-bg)",
                    border: errors.phone ? "2px solid var(--maroon-deep)" : "2px solid transparent",
                    color: "var(--charcoal)",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "var(--gold-primary)")}
                  onBlur={(e) =>
                    (e.target.style.borderColor = errors.phone ? "var(--maroon-deep)" : "transparent")
                  }
                  placeholder="10-digit number"
                />
                {/^[6-9]\d{9}$/.test(formData.phone) && (
                  <span
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-lg"
                    style={{ color: "var(--forest-green)" }}
                  >
                    ✓
                  </span>
                )}
              </div>
              {errors.phone && (
                <p className="text-xs mt-1" style={{ color: "var(--maroon-deep)" }}>
                  {errors.phone}
                </p>
              )}
            </div>

            {/* Address */}
            <div>
              <label
                htmlFor="order-address"
                className="block text-sm font-semibold mb-1.5"
                style={{ color: "var(--charcoal)" }}
              >
                Full Address with Pincode *
              </label>
              <textarea
                id="order-address"
                rows={2}
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 resize-none"
                style={{
                  background: "var(--cream-bg)",
                  border: errors.address ? "2px solid var(--maroon-deep)" : "2px solid transparent",
                  color: "var(--charcoal)",
                }}
                onFocus={(e) => (e.target.style.borderColor = "var(--gold-primary)")}
                onBlur={(e) =>
                  (e.target.style.borderColor = errors.address ? "var(--maroon-deep)" : "transparent")
                }
                placeholder="House no., street, city, state, pincode"
              />
              {errors.address && (
                <p className="text-xs mt-1" style={{ color: "var(--maroon-deep)" }}>
                  {errors.address}
                </p>
              )}
              <p className="text-xs mt-1" style={{ color: "var(--warm-gray)" }}>
                🔒 Address sirf delivery ke liye — share nahi hoga
              </p>
            </div>

            {/* Age Group */}
            <div>
              <label
                htmlFor="order-age"
                className="block text-sm font-semibold mb-1.5"
                style={{ color: "var(--charcoal)" }}
              >
                Age Group *
              </label>
              <select
                id="order-age"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 appearance-none cursor-pointer"
                style={{
                  background: "var(--cream-bg)",
                  border: errors.age ? "2px solid var(--maroon-deep)" : "2px solid transparent",
                  color: formData.age ? "var(--charcoal)" : "var(--warm-gray)",
                }}
              >
                <option value="">Age group chunein</option>
                <option value="18-25">18-25</option>
                <option value="26-35">26-35</option>
                <option value="36-45">36-45</option>
                <option value="46-55">46-55</option>
                <option value="56+">56+</option>
              </select>
              {errors.age && (
                <p className="text-xs mt-1" style={{ color: "var(--maroon-deep)" }}>
                  {errors.age}
                </p>
              )}
            </div>

            {/* Pack Selection */}
            <div>
              <p
                className="text-sm font-semibold mb-2"
                style={{ color: "var(--charcoal)" }}
              >
                Selected Pack *
              </p>
              <div className="space-y-2">
                {(["single", "three", "six"] as PackKey[]).map((key) => {
                  const pack = PRICING[key];
                  return (
                    <label
                      key={key}
                      className="flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-200"
                      style={{
                        background:
                          selectedPack === key
                            ? "rgba(201, 123, 46, 0.08)"
                            : "var(--cream-bg)",
                        border:
                          selectedPack === key
                            ? "2px solid var(--gold-primary)"
                            : "2px solid transparent",
                      }}
                    >
                      <input
                        type="radio"
                        name="pack"
                        value={key}
                        checked={selectedPack === key}
                        onChange={() => setSelectedPack(key)}
                        className="sr-only"
                      />
                      <div
                        className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0"
                        style={{
                          borderColor:
                            selectedPack === key ? "var(--gold-primary)" : "var(--warm-gray)",
                        }}
                      >
                        {selectedPack === key && (
                          <div
                            className="w-2.5 h-2.5 rounded-full"
                            style={{ background: "var(--gold-primary)" }}
                          />
                        )}
                      </div>
                      <div className="flex-1">
                        <span className="text-sm font-semibold">
                          {pack.label} — {formatPrice(pack.price, pack.usdPrice)}
                        </span>
                        {key === "three" && (
                          <span
                            className="ml-2 text-xs px-2 py-0.5 rounded-full font-semibold"
                            style={{
                              background: "var(--gold-primary)",
                              color: "var(--white)",
                            }}
                          >
                            Popular
                          </span>
                        )}
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Error Message */}
            {submitError && (
              <div
                className="p-3 rounded-lg text-sm text-center font-medium"
                style={{
                  background: "rgba(122, 46, 46, 0.08)",
                  border: "1px solid rgba(122, 46, 46, 0.2)",
                  color: "var(--maroon-deep)",
                }}
              >
                ⚠️ {submitError}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`btn-primary w-full !py-4 !text-lg ${isSubmitting ? "opacity-70 cursor-not-allowed" : "animate-pulse-glow"}`}
              id="order-submit-cta"
            >
              {isSubmitting ? "PROCESSING..." : `CONFIRM MY ORDER — ${formatPrice(selectedPrice, selectedUsdPrice)}`}
            </button>

            <div className="flex flex-wrap gap-3 justify-center text-xs" style={{ color: "var(--warm-gray)" }}>
              <span>🔒 100% surakshit</span>
              <span>💵 COD available</span>
              <span>📦 Discreet packaging</span>
            </div>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
}
