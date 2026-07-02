"use client";

import { useEffect, useState } from "react";
import { getWhatsAppUrl } from "@/lib/constants";

export default function ExitIntentPopup() {
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Only desktop has mouseout
    const handleMouseOut = (e: MouseEvent) => {
      if (dismissed || show) return;
      // If mouse leaves the top of the viewport
      if (e.clientY < 20) {
        setShow(true);
      }
    };

    document.addEventListener("mouseout", handleMouseOut);
    return () => document.removeEventListener("mouseout", handleMouseOut);
  }, [dismissed, show]);

  const handleClose = () => {
    setShow(false);
    setDismissed(true);
  };

  if (!show) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      style={{ animation: "fadeIn 0.3s ease" }}
    >
      <div
        className="w-full max-w-md p-6 rounded-2xl relative text-center"
        style={{
          background: "var(--white)",
          boxShadow: "var(--shadow-xl)",
          border: "2px solid var(--gold-primary)",
          animation: "countUp 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-xl font-bold text-gray-400 hover:text-gray-600 outline-none"
        >
          ✕
        </button>

        <span className="text-5xl block mb-3">⏳</span>
        
        <h3 className="font-heading text-2xl font-bold mb-2 text-charcoal">
          Ek Minute Rukiye!
        </h3>
        
        <p className="text-sm mb-6" style={{ color: "var(--warm-gray)" }}>
          Kya aap sahi pack chunein ya dosage ke baare mein confused hain?
          Hamari team se WhatsApp par muft salah lein — koi obligation nahi.
        </p>

        <div className="flex flex-col gap-2">
          <a
            href={getWhatsAppUrl("hero")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp w-full text-center"
            onClick={handleClose}
            id="exit-intent-whatsapp-cta"
          >
            💬 Expert Se Baat Karein
          </a>
          <button
            onClick={handleClose}
            className="text-xs font-semibold py-2 hover:underline"
            style={{ color: "var(--warm-gray)" }}
          >
            Nahi, dhanyavaad
          </button>
        </div>
      </div>
    </div>
  );
}
