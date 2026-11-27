import { ImageResponse } from "next/og";

export const alt = "Ahmed Ben Elghali — AI & Data Engineering Student · Startup Co-founder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#091b2a",
          backgroundImage:
            "radial-gradient(circle at 82% 16%, rgba(249, 115, 22, 0.28), transparent 44%), radial-gradient(circle at 14% 88%, rgba(20, 184, 166, 0.26), transparent 48%)",
          color: "#f8fafc",
          fontFamily: "system-ui, -apple-system, sans-serif"
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "999px",
                border: "1px solid rgba(94, 234, 212, 0.45)",
                backgroundColor: "#16354d",
                color: "#5eead4",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "18px",
                fontWeight: 700
              }}
            >
              AB
            </div>
            <span style={{ fontSize: "20px", color: "#c1d6e6", fontWeight: 500 }}>
              Portfolio · 2026
            </span>
          </div>
          <div
            style={{
              padding: "8px 18px",
              borderRadius: "999px",
              border: "1px solid rgba(251, 146, 60, 0.45)",
              backgroundColor: "rgba(249, 115, 22, 0.16)",
              color: "#fdba74",
              fontSize: "16px",
              fontWeight: 600
            }}
          >
            Co-founder · FixiTechPRO
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 1.02,
              display: "flex"
            }}
          >
            Ahmed Ben Elghali
            <span style={{ color: "#f97316" }}>.</span>
          </div>
          <div
            style={{
              fontSize: "30px",
              color: "#5eead4",
              fontWeight: 600
            }}
          >
            AI & Data Engineering Student · Startup Co-founder
          </div>
          <div
            style={{
              fontSize: "22px",
              color: "#c1d6e6",
              maxWidth: "860px",
              lineHeight: 1.45
            }}
          >
            Building applied AI automation, data workflows, and live B2B SaaS products shaped by real
            client feedback.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(148, 214, 236, 0.2)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#84a7c1"
          }}
        >
          <span>Sousse, Tunisia · EPI Digital School</span>
          <span style={{ color: "#fb923c" }}>Python · AI & Data · n8n · Next.js · Supabase</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
