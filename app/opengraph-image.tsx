import { ImageResponse } from "next/og";
import { site } from "@/lib/portfolio";

export const alt = `${site.name}: ${site.roles.join(", ")}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* The card shown when the site is shared in chat, on LinkedIn or in search results. */
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#0A0A0B", color: "#F5F5F7" }}>
        <div style={{ display: "flex", fontSize: 36, fontWeight: 600 }}>{site.name}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>Ship fast. Stay up. Sleep well.</div>
          <div style={{ display: "flex", marginTop: 32, fontSize: 38, color: "#A1A1A6" }}>SRE, DevOps and Platform Engineer</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, color: "#A1A1A6" }}>
          <div style={{ display: "flex" }}>Kubernetes, AWS, Terraform, CI/CD</div>
          <div style={{ display: "flex", color: "#2997FF" }}>farzanfa.com</div>
        </div>
      </div>
    ),
    size,
  );
}
