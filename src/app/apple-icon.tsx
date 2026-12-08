import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#123C32",
          borderRadius: 36,
        }}
      >
        <svg
          width="128"
          height="128"
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="24"
            cy="24"
            r="20"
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
      </div>
    ),
    { ...size }
  );
}
