import { CTA_URL } from "@/lib/constants";

export function FinalCTA() {
  return (
    <section style={{ padding: "96px 0", textAlign: "center" }}>
      <div className="max-w-6xl mx-auto px-8 md:px-12">
        <h2
          className="font-serif mb-4"
          style={{
            fontSize: "clamp(26px, 4vw, 36px)",
            fontWeight: 400,
            color: "var(--text-1)",
            lineHeight: 1.35,
          }}
        >
          小さな一手が、
          <br />
          <em style={{ color: "var(--gold)" }}>すべてを変える。</em>
        </h2>

        <p
          className="mb-10"
          style={{
            fontSize: "13px",
            color: "var(--text-3)",
            maxWidth: 420,
            margin: "0 auto 40px",
            fontWeight: 300,
            lineHeight: 1.8,
          }}
        >
          DOMINOは、あなたに「努力」を売らない。あなたが勝てる「配置」を一緒に設計するプロジェクトだ。
        </p>

        <div className="flex flex-wrap gap-3 justify-center">
          <a
            href={CTA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            無料相談に申し込む →
          </a>
          <a
            href={CTA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            LINEで詳細を受け取る
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "28px 0",
      }}
    >
      <div
        className="max-w-6xl mx-auto px-8 md:px-12 flex flex-wrap items-center justify-between gap-4"
      >
        <span
          className="font-serif"
          style={{
            fontSize: "13px",
            letterSpacing: "0.25em",
            color: "var(--text-5)",
          }}
        >
          DOMINO
        </span>
        <div className="flex flex-wrap gap-5">
          {["プライバシーポリシー", "特定商取引法に基づく表記", "お問い合わせ"].map(
            (item) => (
              <span
                key={item}
                style={{
                  fontSize: "10px",
                  color: "var(--text-6)",
                  letterSpacing: "0.04em",
                  cursor: "pointer",
                }}
              >
                {item}
              </span>
            )
          )}
        </div>
      </div>
    </footer>
  );
}

export function StickyCTA() {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40"
      style={{
        background: "rgba(12,12,11,0.95)",
        borderTop: "1px solid rgba(255,255,255,0.07)",
        backdropFilter: "blur(12px)",
        padding: "10px 32px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <span
        style={{
          fontSize: "11px",
          color: "var(--text-5)",
          letterSpacing: "0.04em",
          display: "none",
        }}
        className="md:block"
      >
        外見 × SNS の統合プログラム — DOMINO
      </span>
      <div className="flex gap-2 ml-auto">
        <a
          href={CTA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary"
          style={{ padding: "7px 14px", fontSize: "10px" }}
        >
          LINE →
        </a>
        <a
          href={CTA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
          style={{ padding: "7px 18px", fontSize: "10px" }}
        >
          無料相談 →
        </a>
      </div>
    </div>
  );
}
