import { ImageResponse } from "next/og";

export const alt = "ORYVETH — Together, We Create a Better Tomorrow.";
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
          background: "linear-gradient(135deg, #123C32 0%, #172521 100%)",
          color: "#FAF8F1",
          padding: "64px 76px",
        }}
      >
        {/* Top Row: Brand Logo + Pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <svg
              width="72"
              height="72"
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="24"
                cy="24"
                r="21"
                stroke="#E9B949"
                strokeWidth="1.75"
              />
              <circle cx="24" cy="14" r="4" fill="#E9B949" />
              <path
                d="M12 27C12 21 17 18 24 24C31 18 36 21 36 27C36 33 30 37 24 37C18 37 12 33 12 27Z"
                fill="#23856D"
              />
              <path
                d="M24 36V21M24 26C21 23 18 22 16 23M24 24C27 21 30 20 32 21"
                stroke="#FAF8F1"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: 42,
                  fontWeight: 700,
                  letterSpacing: "0.16em",
                  color: "#FAF8F1",
                }}
              >
                ORYVETH
              </span>
              <span
                style={{
                  fontSize: 16,
                  letterSpacing: "0.24em",
                  textTransform: "uppercase",
                  color: "#E9B949",
                  marginTop: 4,
                }}
              >
                Charitable Trust
              </span>
            </div>
          </div>

          <div
            style={{
              padding: "10px 24px",
              borderRadius: 999,
              border: "1px solid rgba(233, 185, 73, 0.45)",
              color: "#E9B949",
              fontSize: 18,
              fontWeight: 600,
            }}
          >
            Humanity • Hope • Transformation
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.12,
              color: "#FAF8F1",
              maxWidth: 980,
            }}
          >
            Together, We Create a Better Tomorrow.
          </div>
          <div
            style={{
              fontSize: 26,
              color: "rgba(250, 248, 241, 0.82)",
              maxWidth: 920,
              lineHeight: 1.4,
            }}
          >
            Empowering Lives. Inspiring Hope. Transforming Communities through
            education, healthcare, women empowerment & sustainability.
          </div>
        </div>

        {/* Bottom Accent Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.16)",
            paddingTop: 24,
            fontSize: 18,
            color: "#E9B949",
          }}
        >
          <span>Education • Healthcare • Women Empowerment • Environment</span>
          <span style={{ color: "#FAF8F1" }}>www.oryveth.co.in</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
