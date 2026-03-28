import { INSTRUCTORS, WHY_REASONS } from "@/lib/constants";

export default function Instructor() {
  return (
    <section className="section-border" style={{ padding: "72px 0" }}>
      <div className="max-w-6xl mx-auto px-8 md:px-12">
        <p className="eyebrow mb-3">Instructor</p>
        <h2
          className="font-serif mb-3"
          style={{
            fontSize: "clamp(22px, 3vw, 28px)",
            fontWeight: 400,
            color: "var(--text-1)",
          }}
        >
          なぜ、<em style={{ color: "var(--gold)" }}>この2人</em>なのか。
        </h2>
        <p
          className="mb-10"
          style={{
            fontSize: "13px",
            color: "var(--text-3)",
            fontWeight: 300,
            lineHeight: 1.75,
          }}
        >
          外見改善の専門家と、SNS・モテ攻略のプロが組む。それ自体が、DOMINOの答えだ。
        </p>

        {/* Instructor cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 grid-border mb-px">
          {INSTRUCTORS.map((inst) => (
            <div
              key={inst.handle}
              className="grid-cell"
              style={{ padding: "38px 32px" }}
            >
              {/* Avatar */}
              <div
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: "50%",
                  overflow: "hidden",
                  border: "1px solid rgba(255,255,255,0.12)",
                  marginBottom: 16,
                  background: "var(--bg-2)",
                }}
              >
                {inst.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={inst.image}
                    alt={inst.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                ) : (
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      display: "flex",
                      alignItems: "flex-end",
                      justifyContent: "center",
                    }}
                  >
                    <div
                      style={{
                        width: 34,
                        height: 44,
                        background: "#252320",
                        borderRadius: "4px 4px 0 0",
                      }}
                    />
                  </div>
                )}
              </div>

              <h3
                className="font-serif mb-1"
                style={{ fontSize: "22px", fontWeight: 400, color: "var(--text-1)" }}
              >
                {inst.name}
              </h3>
              <p
                style={{
                  fontSize: "10px",
                  color: "var(--text-5)",
                  letterSpacing: "0.04em",
                  marginBottom: 5,
                  fontFamily: "var(--font-sans)",
                }}
              >
                {inst.handle}
              </p>
              <p
                className="eyebrow mb-3"
                style={{ fontSize: "9px", color: "var(--gold)", letterSpacing: "0.16em" }}
              >
                {inst.domain}
              </p>
              <p
                className="mb-6"
                style={{
                  fontSize: "12px",
                  color: "var(--text-3)",
                  fontWeight: 300,
                  lineHeight: 1.65,
                }}
              >
                {inst.tagline}
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 grid-border mb-6">
                {inst.stats.map((s) => (
                  <div
                    key={s.label}
                    className="grid-cell"
                    style={{ padding: "14px 12px" }}
                  >
                    <p
                      className="font-serif"
                      style={{
                        fontSize: "17px",
                        color: "var(--text-1)",
                        lineHeight: 1,
                        marginBottom: 3,
                      }}
                    >
                      {s.num}
                    </p>
                    <p
                      style={{
                        fontSize: "9px",
                        color: "var(--text-4)",
                        letterSpacing: "0.05em",
                      }}
                    >
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Quote */}
              <blockquote
                className="mb-5"
                style={{
                  borderLeft: "1px solid rgba(200,191,160,0.2)",
                  paddingLeft: 14,
                }}
              >
                <p
                  className="font-serif"
                  style={{
                    fontSize: "12px",
                    color: "var(--text-3)",
                    lineHeight: 1.7,
                    fontStyle: "italic",
                  }}
                >
                  {inst.quote}
                </p>
              </blockquote>

              {/* Skills */}
              <div className="flex flex-wrap gap-1 mb-5">
                {inst.skills.map((skill) => (
                  <span
                    key={skill}
                    style={{
                      fontSize: "9px",
                      letterSpacing: "0.06em",
                      color: "var(--text-5)",
                      border: "1px solid rgba(255,255,255,0.07)",
                      padding: "3px 9px",
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* SNS link */}
              <a
                href={inst.xUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontSize: "10px",
                  letterSpacing: "0.1em",
                  color: "var(--text-5)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  padding: "5px 12px",
                  textDecoration: "none",
                  display: "inline-block",
                  transition: "color 0.15s",
                }}
              >
                X {inst.handle} →
              </a>
            </div>
          ))}
        </div>

        {/* Why reasons */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 grid-border"
          style={{ background: "var(--bg-3)" }}
        >
          {WHY_REASONS.map((r) => (
            <div
              key={r.num}
              style={{ background: "var(--bg-3)", padding: "28px 24px" }}
            >
              <p
                className="eyebrow mb-3"
                style={{ fontSize: "9px", color: "var(--text-6)" }}
              >
                {r.num}
              </p>
              <h4
                className="font-serif mb-3"
                style={{
                  fontSize: "15px",
                  fontWeight: 400,
                  color: "#8a8380",
                  lineHeight: 1.4,
                }}
              >
                {r.title}
              </h4>
              <p
                style={{
                  fontSize: "11px",
                  color: "var(--text-4)",
                  lineHeight: 1.75,
                  fontWeight: 300,
                }}
              >
                {r.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
