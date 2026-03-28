import { CTA_URL } from "@/lib/constants";

export default function MidCTA() {
  return (
    <section
      style={{
        padding: "52px 0",
        textAlign: "center",
        background: "var(--bg-2)",
        borderBottom: "1px solid rgba(255,255,255,0.07)",
      }}
    >
      <div className="max-w-6xl mx-auto px-8">
        <p
          className="mb-5"
          style={{
            fontSize: "13px",
            color: "var(--text-3)",
            fontWeight: 300,
            letterSpacing: "0.04em",
          }}
        >
          外見とSNSを同時に攻略したい方へ。まずは話を聞いてみてください。
        </p>
        <a
          href={CTA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
        >
          無料相談に申し込む →
        </a>
      </div>
    </section>
  );
}
