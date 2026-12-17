import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "PPS Group of Realty - trusted real estate in Noida";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const [cover, logo] = await Promise.all([
    readFile(join(process.cwd(), "public/assets/img/hero/hero_bg_1_1.jpg")),
    readFile(join(process.cwd(), "public/assets/img/logo.png")),
  ]);
  const coverSrc = `data:image/jpeg;base64,${cover.toString("base64")}`;
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        backgroundColor: "#10243a",
      }}
    >
      {/* ImageResponse needs embedded image data rather than next/image. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={coverSrc}
        alt=""
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(90deg, rgba(8, 20, 38, 0.94) 0%, rgba(8, 20, 38, 0.68) 52%, rgba(8, 20, 38, 0.12) 100%)",
        }}
      />
      <div
        style={{
          display: "flex",
          position: "relative",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          width: "100%",
          padding: "64px 76px",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logoSrc}
          alt="PPS Group of Realty"
          width={230}
          height={131}
          style={{ objectFit: "contain", marginBottom: 28 }}
        />
        <div
          style={{
            color: "#f6c94a",
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: 3,
          }}
        >
          TRUSTED REAL ESTATE IN NOIDA
        </div>
        <div
          style={{
            display: "flex",
            maxWidth: 820,
            marginTop: 16,
            color: "#ffffff",
            fontSize: 52,
            fontWeight: 700,
            lineHeight: 1.15,
          }}
        >
          Find your next home with confidence
        </div>
        <div
          style={{
            marginTop: 22,
            color: "#ffffff",
            fontSize: 24,
          }}
        >
          Apartments · Villas · Plots
        </div>
      </div>
    </div>,
    size,
  );
}
