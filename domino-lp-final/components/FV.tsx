import { CTA_URL } from "@/lib/constants";

export default function FV() {
  return (
    <section
      className="section-border"
      style={{ padding: "140px 0 80px" }}
    >
      <div className="max-w-6xl mx-auto px-8 md:px-12">
        <p
          className="eyebrow mb-8"
          style={{ fontSize: "11px", letterSpacing: "0.2em" }}
        >
          外見改善 × ショートSNS攻略
        </p>

        <h1
          className="font-serif mb-6"
          style={{
            fontSize: "clamp(36px, 5vw, 52px)",
            fontWeight: 400,
            lineHeight: 1.2,
            color: "var(--text-1)",
            letterSpacing: "-0.01em",
          }}
        >
          努力してるのに
          <br />
          勝てない人へ。
          <br />
          原因は
          <em style={{ color: "var(--gold)" }}>&ldquo;配置&rdquo;</em>
          です。
        </h1>

        <p
          className="mb-10"
          style={{
            fontSize: "14px",
            color: "var(--text-3)",
            lineHeight: 1.8,
            maxWidth: "460px",
            fontWeight: 300,
          }}
        >
          外見と発信を揃えた瞬間、人生は連鎖的に伸びる。
          <br />
          DOMINOは、スキルを売るのではなく、
          <br />
          あなたが勝てる配置を作るプロジェクトだ。
        </p>

        <div className="flex flex-wrap gap-3 mb-6">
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

        <p
          style={{
            fontSize: "11px",
            color: "var(--text-5)",
            letterSpacing: "0.04em",
          }}
        >
          強引な営業はしません。まず、話を聞かせてください。
        </p>
      </div>
    </section>
  );
}
