import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "ITAfx Education — Learn Financial Market Analysis. 120+ hours. Educational content only.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(145deg, #040711 0%, #0D1220 50%, #040711 100%)",
          fontFamily: "Inter, sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "-25%",
            left: "-5%",
            width: "55%",
            height: "110%",
            borderRadius: "50%",
            background: "radial-gradient(ellipse, rgba(77,111,239,0.12) 0%, transparent 65%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-35%",
            right: "-10%",
            width: "50%",
            height: "85%",
            borderRadius: "50%",
            background: "radial-gradient(ellipse, rgba(249,115,22,0.07) 0%, transparent 60%)",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "28px",
          }}
        >
          <span
            style={{
              fontSize: "26px",
              fontWeight: 700,
              color: "#4D6FEF",
              letterSpacing: "3px",
            }}
          >
            ITAfx EDUCATION
          </span>
        </div>

        <div
          style={{
            fontSize: "48px",
            fontWeight: 800,
            color: "#e8edf5",
            textAlign: "center",
            lineHeight: 1.12,
            maxWidth: "880px",
            marginBottom: "14px",
          }}
        >
          Knowledge Before Action.
        </div>

        <div
          style={{
            fontSize: "48px",
            fontWeight: 800,
            textAlign: "center",
            lineHeight: 1.12,
            background: "linear-gradient(135deg, #EA580C, #F97316, #FDBA74)",
            backgroundClip: "text",
            color: "transparent",
            marginBottom: "24px",
          }}
        >
          Built on Study, Not Hype.
        </div>

        <div
          style={{
            fontSize: "18px",
            color: "rgba(255,255,255,0.55)",
            textAlign: "center",
            maxWidth: "680px",
            lineHeight: 1.5,
          }}
        >
          120+ hours &middot; Market analysis &middot; Risk awareness &middot; Behavioral finance
        </div>

        <div
          style={{
            display: "flex",
            gap: "20px",
            marginTop: "36px",
            alignItems: "center",
          }}
        >
          {["Educational Only", "No Advisory", "No Guarantees", "Adults 18+"].map(
            (label) => (
              <div
                key={label}
                style={{
                  padding: "7px 14px",
                  borderRadius: "6px",
                  background: "rgba(77,111,239,0.08)",
                  border: "1px solid rgba(77,111,239,0.18)",
                  color: "#60a5fa",
                  fontSize: "15px",
                  fontWeight: 600,
                }}
              >
                {label}
              </div>
            )
          )}
        </div>

        <div
          style={{
            position: "absolute",
            bottom: "22px",
            fontSize: "12px",
            color: "rgba(255,255,255,0.30)",
            textAlign: "center",
          }}
        >
          Educational content only. Markets carry real risk of loss. Not financial advice.
        </div>
      </div>
    ),
    { ...size }
  );
}
