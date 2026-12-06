import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.pageTitle}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          padding: "72px",
          alignItems: "stretch",
          justifyContent: "space-between",
          backgroundColor: "#F4F3EC",
          color: "#17221C",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", width: "68%", flexDirection: "column", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                display: "flex",
                width: "48px",
                height: "48px",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid #315C3C",
                color: "#315C3C",
                fontSize: "16px",
              }}
            >
              HG
            </div>
            <span style={{ fontSize: "22px" }}>{site.name}</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
            <div style={{ width: "92px", height: "3px", backgroundColor: "#315C3C" }} />
            <div style={{ fontSize: "47px", lineHeight: 1.18, letterSpacing: "-2px" }}>{site.hero.line}</div>
            <div style={{ color: "#4F5C52", fontSize: "22px" }}>Projects · About · Experience · Contact</div>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            width: "230px",
            height: "230px",
            alignSelf: "center",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid #D7DED4",
            borderRadius: "50%",
            background: "radial-gradient(circle, #EAECE3 0%, #F4F3EC 70%)",
            color: "#315C3C",
            fontSize: "32px",
          }}
        >
          HG
        </div>
      </div>
    ),
    { ...size }
  );
}
