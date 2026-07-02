"use client";

import { useEffect, useState, useRef } from "react";
import { getWhatsAppUrl } from "@/lib/constants";

export default function ScrollBackNudge() {
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const lastScrollY = useRef(0);
  const maxScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      if (dismissed || show) return;

      const currentScrollY = window.scrollY;
      
      // Update max scroll depth reached
      if (currentScrollY > maxScrollY.current) {
        maxScrollY.current = currentScrollY;
      }

      // Check if user has scrolled down significantly (>60% of page height)
      const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
      const reached60 = pageHeight > 0 && maxScrollY.current / pageHeight > 0.6;

      // If user scrolled up by more than 150px after reaching 60%
      if (reached60 && lastScrollY.current - currentScrollY > 150) {
        setShow(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [dismissed, show]);

  const handleClose = () => {
    setShow(false);
    setDismissed(true);
  };

  if (!show) return null;

  return (
    <div
      className="fixed top-4 left-4 right-4 z-50 md:hidden flex items-center justify-between p-4 rounded-xl shadow-lg border"
      style={{
        background: "var(--white)",
        borderColor: "var(--gold-primary)",
        boxShadow: "var(--shadow-lg)",
        animation: "countUp 0.3s ease",
      }}
    >
      <div className="flex items-center gap-3">
        <span className="text-2xl">💡</span>
        <div>
          <p className="text-xs font-semibold text-charcoal">Sawaal hai?</p>
          <p className="text-[11px]" style={{ color: "var(--warm-gray)" }}>
            WhatsApp par muft salah lein — Free
          </p>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <a
          href={getWhatsAppUrl("sticky")}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp !py-1.5 !px-3.5 !text-xs !shadow-none font-bold"
          onClick={handleClose}
          id="scroll-nudge-whatsapp-cta"
        >
          Chat
        </a>
        <button
          onClick={handleClose}
          className="text-gray-400 hover:text-gray-600 text-sm font-bold p-1"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
