import { PILLARS } from "@/lib/constants";

export function Empathy() {
  const pains = [
    "外見に自信がなく、SNS発信に踏み出せない",
    "フォロワーが伸びない。投稿しても反応がない",
    "外見・発信・収益がバラバラで、線にならない",
    "努力は続けているのに、周囲との差が縮まらない",
    "勝ち筋が見えないまま、時間だけが過ぎていく",
  ];

  return (
    <section className="section-border" style={{ padding: "72px 0" }}>
      <div className="max-w-6xl mx-auto px-8 md:px-12">
        <p className="eyebrow mb-10">こんな悩みはないか</p>
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <ul className="flex flex-col gap-4">
            {pains.map((pain, i) => (
              <li
                key={i}
                className="text-sm"
                style={{
                  color: "var(--text-3)",
                  fontWeight: 300,
                  lineHeight: 1.65,
                  paddingLeft: "16px",
                  borderLeft: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                {pain}
              </li>
            ))}
          </ul>

          <div>
            <h2
              className="font-serif mb-5"
              style={{
                fontSize: "clamp(20px, 2.5vw, 24px)",
                fontWeight: 400,
                color: "var(--text-1)",
                lineHeight: 1.5,
              }}
            >
              問題は、努力量ではない。
              <br />
              配置の設計が
              <em style={{ color: "var(--gold)" }}>ずれているだけ</em>
              だ。
            </h2>
            <p
              style={{
                fontSize: "12px",
                color: "var(--text-3)",
                lineHeight: 1.9,
                fontWeight: 300,
              }}
            >
              ドミノの最初の一手が正しい場所に置かれると、あとは連鎖する。外見、発信、影響力、収益——これらは別々に攻略するものではなく、正しい順序と配置で統合するものだ。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Pillars() {
  return (
    <section
      className="section-border"
      style={{ padding: "72px 0", background: "var(--bg-3)" }}
    >
      <div className="max-w-6xl mx-auto px-8 md:px-12">
        <p className="eyebrow mb-4">提供領域</p>
        <h2
          className="font-serif mb-10"
          style={{
            fontSize: "clamp(22px, 3vw, 28px)",
            fontWeight: 400,
            color: "var(--text-1)",
          }}
        >
          DOMINOが設計する、
          <em style={{ color: "var(--gold)" }}>3つの領域</em>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 grid-border">
          {PILLARS.map((p) => (
            <div key={p.num} className="grid-cell" style={{ padding: "32px 28px" }}>
              <p
                className="eyebrow mb-4"
                style={{ fontSize: "9px", color: "var(--text-5)" }}
              >
                {p.num}
              </p>
              <h3
                className="font-serif mb-3"
                style={{
                  fontSize: "18px",
                  fontWeight: 400,
                  color: "var(--text-1)",
                  lineHeight: 1.35,
                  whiteSpace: "pre-line",
                }}
              >
                {p.title}
              </h3>
              <p
                style={{
                  fontSize: "11px",
                  color: "var(--text-3)",
                  lineHeight: 1.75,
                  fontWeight: 300,
                }}
              >
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
