import { VOICES } from "@/lib/constants";

export default function Voice() {
  return (
    <section
      className="section-border"
      style={{ padding: "72px 0", background: "var(--bg-3)" }}
    >
      <div className="max-w-6xl mx-auto px-8 md:px-12">
        <p className="eyebrow mb-3">Voice</p>
        <h2
          className="font-serif mb-3"
          style={{
            fontSize: "clamp(22px, 3vw, 28px)",
            fontWeight: 400,
            color: "var(--text-1)",
          }}
        >
          実際に、<em style={{ color: "var(--gold)" }}>こう変わった。</em>
        </h2>
        <p
          className="mb-10"
          style={{ fontSize: "13px", color: "var(--text-3)", fontWeight: 300, lineHeight: 1.75 }}
        >
          DOMINOを経た受講生の声。数字より先に、人生が変わった。
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 grid-border">
          {VOICES.map((v, i) => {
            const isLast = i === VOICES.length - 1;
            return (
              <div
                key={v.num}
                className="grid-cell"
                style={{
                  padding: "28px 26px",
                  position: "relative",
                  gridColumn: isLast ? "1 / -1" : undefined,
                }}
              >
                {/* Number watermark */}
                <span
                  className="font-serif"
                  style={{
                    position: "absolute",
                    top: 24,
                    right: 24,
                    fontSize: "28px",
                    color: "rgba(255,255,255,0.04)",
                    lineHeight: 1,
                    userSelect: "none",
                  }}
                >
                  {v.num}
                </span>

                {/* Meta */}
                <div className="flex items-center gap-3 mb-5">
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      background: "#1a1917",
                      border: "1px solid rgba(255,255,255,0.08)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "11px",
                      color: "var(--text-4)",
                      flexShrink: 0,
                    }}
                  >
                    {v.age}
                  </div>
                  <div>
                    <p
                      style={{
                        fontSize: "12px",
                        color: "var(--text-2)",
                        marginBottom: 2,
                      }}
                    >
                      {v.profile}
                    </p>
                    <p
                      style={{
                        fontSize: "9px",
                        color: "var(--text-5)",
                        letterSpacing: "0.04em",
                      }}
                    >
                      {v.plan}
                    </p>
                  </div>
                </div>

                {/* Body */}
                <p
                  className="mb-4"
                  style={{
                    fontSize: "11px",
                    color: "var(--text-3)",
                    lineHeight: 1.85,
                    fontWeight: 300,
                    maxWidth: isLast ? 560 : undefined,
                  }}
                >
                  {v.body}
                </p>

                {/* Result tags */}
                <div className="flex flex-wrap gap-1">
                  {v.highlights.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontSize: "9px",
                        letterSpacing: "0.04em",
                        color: "var(--gold)",
                        border: "1px solid rgba(200,191,160,0.18)",
                        padding: "2px 8px",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
