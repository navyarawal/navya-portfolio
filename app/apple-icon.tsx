import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// a little chip: copper pins behind a dark square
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
          position: "relative",
          background: "#fbfbfc",
        }}
      >
        {[47.8, 81.6, 115.3].map((at) => (
          <div key={at} style={{ display: "flex", position: "absolute", left: 11.3, top: at, width: 157.5, height: 16.9, background: "#ad6335" }} />
        ))}
        {[47.8, 81.6, 115.3].map((at) => (
          <div key={at} style={{ display: "flex", position: "absolute", top: 11.3, left: at, height: 157.5, width: 16.9, background: "#ad6335" }} />
        ))}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 123.8,
            height: 123.8,
            borderRadius: 16.9,
            background: "#26282a",
            color: "#fbfbfc",
            fontSize: 67.5,
            fontWeight: 700,
            position: "relative",
          }}
        >
          NR
        </div>
      </div>
    ),
    { ...size }
  );
}
