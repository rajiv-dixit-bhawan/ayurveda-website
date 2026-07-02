"use client";

import { useEffect, useState } from "react";

export default function StickyBottomBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show when user scrolls past 600px (hero height approximate)
      // Hide when near the order form
      const orderForm = document.getElementById("order-form");
      let nearOrderForm = false;
      
      if (orderForm) {
        const rect = orderForm.getBoundingClientRect();
        nearOrderForm = rect.top < window.innerHeight;
      }
      
      setVisible(window.scrollY > 600 && !nearOrderForm);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden flex items-center justify-between px-5 py-3 border-t bg-white animate-slide-up"
      style={{
        boxShadow: "0 -4px 15px rgba(26, 26, 26, 0.08)",
        borderColor: "rgba(201, 123, 46, 0.15)",
        animation: "countUp 0.3s ease",
      }}
    >
      <div className="flex flex-col">
        <span className="text-xs uppercase font-semibold text-gray-500">Maha Rasendra</span>
        <div className="flex items-center gap-1.5">
          <span className="font-heading text-lg font-bold" style={{ color: "var(--gold-primary)" }}>
            ₹2,490
          </span>
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{ background: "rgba(74, 124, 92, 0.1)", color: "var(--forest-green)" }}>
            Save ₹1,000
          </span>
        </div>
      </div>
      
      <a
        href="#order-form"
        className="btn-primary !py-2.5 !px-5 !text-sm !shadow-none font-bold"
      >
        📦 Order Now
      </a>
    </div>
  );
}
