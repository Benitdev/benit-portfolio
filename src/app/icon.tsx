import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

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
          overflow: "hidden",
          borderRadius: 12,
          border: "2px solid #e3a857",
          background: "#0a0a0b",
          color: "#f0c283",
          fontFamily: "monospace",
          fontSize: 20,
          fontWeight: 700,
          letterSpacing: 1,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 5,
            display: "flex",
            border: "1px solid rgba(227, 168, 87, 0.28)",
            borderRadius: 7,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 18,
            height: 3,
            display: "flex",
            background: "#f0c283",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 0,
            bottom: 0,
            width: 18,
            height: 3,
            display: "flex",
            background: "#e3a857",
          }}
        />
        <span style={{ display: "flex", transform: "translateY(-1px)" }}>PVT</span>
      </div>
    ),
    size,
  );
}
