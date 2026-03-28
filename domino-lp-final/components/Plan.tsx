import { CTA_URL, PLAN_FEATURES } from "@/lib/constants";

export default function Plan() {
  return (
    <section className="section-border" style={{ padding: "72px 0" }}>
      <div className="max-w-6xl mx-auto px-8 md:px-12">
        <p className="eyebrow mb-3">Plan</p>
        <h2
          className="font-serif mb-3"
          style={{
            fontSize: "clamp(22px, 3vw, 28px)",
            fontWeight: 400,
            color: "var(--text-1)",
          }}
        >
          料金プラン
        </h2>
        <p
          className="mb-10"
          style={{ fontSize: "13px", color: "var(--text-3)", fontWeight: 300, lineHeight: 1.75 }}
        >
          価格は面談にてご案内しています。分割払いにも対応しています。
        </p>

        {/* Plan card */}
        <div style={{ maxWidth: 480, margin: "0 auto" }}>
          <div
            style={{
              background: "var(--bg-2)",
              border: "1px solid rgba(200,191,160,0.15)",
              padding: "44px 40px",
              position: "relative",
            }}
          >
            {/* Top accent line */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: 2,
                background: "var(--gold)",
              }}
            />

            <span
              className="eyebrow"
              style={{
                display: "block",
                fontSize: "9px",
                letterSpacing: "0.2em",
                color: "var(--gold)",
                marginBottom: 18,
              }}
            >
              DOMINO Standard
            </span>

            <h3
              className="font-serif mb-2"
              style={{ fontSize: "22px", fontWeight: 400, color: "var(--text-1)" }}
            >
              1年プラン
            </h3>

            <p
              className="font-serif mb-1"
              style={{ fontSize: "36px", fontWeight: 400, color: "var(--gold)", lineHeight: 1 }}
            >
              ASK
            </p>
            <p
              className="mb-6"
              style={{
                fontSize: "10px",
                color: "var(--text-4)",
                letterSpacing: "0.04em",
              }}
            >
              ※ 面談にてご案内
            </p>

            <div
              style={{
                width: 28,
                height: 1,
                background: "rgba(200,191,160,0.22)",
                marginBottom: 20,
              }}
            />

            <ul className="flex flex-col gap-3 mb-6">
              {PLAN_FEATURES.map((f) => (
                <li
                  key={f}
                  style={{
                    fontSize: "12px",
                    color: "var(--text-3)",
                    fontWeight: 300,
                    paddingLeft: 14,
                    position: "relative",
                    lineHeight: 1.5,
                  }}
                >
                  <span
                    style={{
                      position: "absolute",
                      left: 0,
                      color: "var(--text-5)",
                    }}
                  >
                    —
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <div
              style={{
                fontSize: "11px",
                color: "var(--text-4)",
                lineHeight: 1.7,
                padding: "12px 14px",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              外見とSNSを統合し、収益化・影響力の拡大まで本格的に設計したい方向け。外見と発信習慣が定着するには最低1年の実践期間が必要なため、1プランに絞ってご提供しています。
            </div>
          </div>

          {/* Installment banner */}
          <div
            style={{
              background: "var(--bg)",
              border: "1px solid rgba(200,191,160,0.1)",
              borderTop: "none",
              padding: "16px 18px",
              display: "flex",
              alignItems: "flex-start",
              gap: 12,
            }}
          >
            <span style={{ fontSize: "14px", flexShrink: 0, marginTop: 1 }}>
              💳
            </span>
            <div>
              <p
                style={{
                  fontSize: "11px",
                  color: "var(--gold)",
                  letterSpacing: "0.06em",
                  marginBottom: 3,
                }}
              >
                分割払い対応
              </p>
              <p
                style={{
                  fontSize: "11px",
                  color: "var(--text-4)",
                  fontWeight: 300,
                  lineHeight: 1.65,
                }}
              >
                クレジットカード・分割払いに対応。月々の負担に合わせた支払い方法は面談時にご相談ください。
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <a
            href={CTA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            料金・詳細を面談で確認する →
          </a>
          <p
            className="mt-3"
            style={{
              fontSize: "11px",
              color: "var(--text-5)",
              letterSpacing: "0.03em",
            }}
          >
            強引な営業はしません。まずは話を聞くだけでも大丈夫です。
          </p>
        </div>
      </div>
    </section>
  );
}
