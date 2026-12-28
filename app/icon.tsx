import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

// a little chip: copper pins behind a dark square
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
        }}
      >
        {[8.5, 14.5, 20.5].map((at) => (
          <div key={at} style={{ display: "flex", position: "absolute", left: 2, top: at, width: 28, height: 3, background: "#ad6335" }} />
        ))}
        {[8.5, 14.5, 20.5].map((at) => (
          <div key={at} style={{ display: "flex", position: "absolute", top: 2, left: at, height: 28, width: 3, background: "#ad6335" }} />
        ))}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 22,
            height: 22,
            borderRadius: 3,
            background: "#26282a",
            color: "#eceeef",
            fontSize: 12,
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
