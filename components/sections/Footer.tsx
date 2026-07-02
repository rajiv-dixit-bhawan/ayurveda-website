"use client";

import Link from "next/link";
import { EMAIL, PHONE_DISPLAY, ADDRESS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer
      id="footer"
      className="py-12 md:py-16"
      style={{ background: "var(--charcoal)" }}
    >
      <div className="container-main">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
          {/* Brand */}
          <div>
            <h3
              className="font-heading text-xl font-bold mb-3"
              style={{ color: "var(--gold-shimmer)" }}
            >
              Rajiv Dixit Ayurveda Centre
            </h3>
            <p className="text-sm leading-relaxed mb-4" style={{ color: "rgba(255,255,255,0.6)" }}>
              Swargiya Rajiv Dixit Ji ke vicharon se prerit — premium Ayurvedic
              wellness guidance since 1990.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sm mb-3 text-white">Sampark</h4>
            <div className="space-y-2 text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>
              <p>📧 {EMAIL}</p>
              <p>📱 {PHONE_DISPLAY}</p>
              <p>📍 {ADDRESS}</p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          className="border-t mb-6"
          style={{ borderColor: "rgba(255,255,255,0.1)" }}
        />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
            ⚠️ 18+ product. Ayurvedic disclaimer applies.
          </p>
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
            © 2026 Rajiv Dixit Ayurveda Centre. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>
            <Link href="/disclaimer" className="hover:text-white transition-colors">
              Disclaimer
            </Link>
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/refund-cod-policy" className="hover:text-white transition-colors">
              Refund & COD
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
