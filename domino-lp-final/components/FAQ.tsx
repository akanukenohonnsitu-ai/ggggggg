"use client";
import { useState } from "react";
import { FAQS } from "@/lib/constants";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      className="section-border"
      style={{ padding: "72px 0", background: "var(--bg-3)" }}
    >
      <div className="max-w-6xl mx-auto px-8 md:px-12">
        <p className="eyebrow mb-3">FAQ</p>
        <h2
          className="font-serif mb-10"
          style={{
            fontSize: "clamp(22px, 3vw, 28px)",
            fontWeight: 400,
            color: "var(--text-1)",
          }}
        >
          よくある質問
        </h2>

        <div style={{ maxWidth: 680 }}>
          {FAQS.map((faq, i) => (
            <div
              key={i}
              style={{
                borderBottom: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full text-left"
                style={{
                  padding: "18px 0",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  gap: 16,
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                <span
                  style={{
                    fontSize: "13px",
                    color: "var(--text-3)",
                    fontWeight: 300,
                    lineHeight: 1.5,
                  }}
                >
                  {faq.q}
                </span>
                <span
                  style={{
                    fontSize: "18px",
                    color: "var(--text-5)",
                    flexShrink: 0,
                    marginTop: 1,
                    transition: "transform 0.2s",
                    transform: open === i ? "rotate(45deg)" : "none",
                    display: "inline-block",
                  }}
                >
                  ＋
                </span>
              </button>

              <div
                style={{
                  overflow: "hidden",
                  maxHeight: open === i ? 200 : 0,
                  transition: "max-height 0.3s ease",
                }}
              >
                <p
                  style={{
                    fontSize: "12px",
                    color: "var(--text-4)",
                    fontWeight: 300,
                    lineHeight: 1.8,
                    paddingBottom: 18,
                  }}
                >
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
