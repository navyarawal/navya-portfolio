import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = site.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const pins = [0, 1, 2, 3, 4, 5, 6, 7];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#fbfbfc", position: "relative" }}>
        <div style={{ display: "flex", position: "absolute", left: 0, top: 262, width: 440, height: 7, background: "#ad6335" }} />
        <div style={{ display: "flex", position: "absolute", left: 760, top: 362, width: 440, height: 7, background: "#ad6335" }} />
        {pins.map((i) => (
          <div key={i} style={{ display: "flex", position: "absolute", left: 405, top: 157 + i * 40, width: 390, height: 20, background: "#8f9499", borderRadius: 3 }} />
        ))}
        {pins.map((i) => (
          <div key={i} style={{ display: "flex", position: "absolute", top: 120, left: 450 + i * 40, height: 390, width: 20, background: "#8f9499", borderRadius: 3 }} />
        ))}
        <div
          style={{
            display: "flex",
            position: "absolute",
            left: 430,
            top: 145,
            width: 340,
            height: 340,
            borderRadius: 10,
            background: "#26282a",
            boxShadow: "14px 18px 40px rgba(40,46,54,.35)",
            alignItems: "center",
            justifyContent: "center",
            color: "#c9ccce",
            fontSize: 38,
            letterSpacing: 3,
          }}
        >
          NAVYA RAWAL
        </div>
        <div style={{ display: "flex", position: "absolute", left: 463, top: 178, width: 16, height: 16, borderRadius: 16, background: "#151617" }} />
        <div style={{ display: "flex", position: "absolute", left: 0, width: 1200, bottom: 48, justifyContent: "center", color: "#62676c", fontSize: 28 }}>
          Electrical Engineering &amp; Computer Science @ UCLA
        </div>
      </div>
    ),
    { ...size }
  );
}
