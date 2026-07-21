import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

/** Favicon: the same monoline b used in the portfolio wordmark. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          background: "#0a0a0b",
          borderRadius: 12,
        }}
      >
        <svg width="48" height="48" viewBox="0 0 64 64" fill="none">
          <path
            d="M19 9V39.5C19 50.3 26.8 56 36.6 56C47.4 56 55 48.1 55 37.8C55 27.5 47.7 20 37.6 20C29.4 20 23.7 24.1 19 30.2"
            stroke="#f5f0e8"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M36.8 20C47.5 20 55 27.5 55 37.8C55 48.1 47.4 56 36.6 56"
            stroke="#e3a857"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <rect x="49.5" y="34.5" width="7" height="7" rx="1.5" fill="#f0c283" />
        </svg>
      </div>
    ),
    size,
  );
}
