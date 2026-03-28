"use client";
import { CTA_URL } from "@/lib/constants";
import { useState, useEffect } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(12,12,11,0.95)" : "transparent",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.07)" : "none",
        backdropFilter: scrolled ? "blur(12px)" : "none",
      }}
    >
      <div className="max-w-6xl mx-auto px-8 md:px-12 flex items-center justify-between h-16">
        <div
          className="font-serif text-lg tracking-[0.28em]"
          style={{ color: "var(--text-1)" }}
        >
          DOMINO
        </div>
        <div className="hidden md:flex items-center gap-8">
          {["DOMINOとは", "プログラム", "講師紹介", "料金"].map((item) => (
            <span
              key={item}
              className="text-xs tracking-widest cursor-pointer transition-colors"
              style={{ color: "var(--text-4)", letterSpacing: "0.08em" }}
            >
              {item}
            </span>
          ))}
          <a
            href={CTA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ padding: "7px 18px", fontSize: "10px" }}
          >
            無料相談
          </a>
        </div>
      </div>
    </nav>
  );
}
