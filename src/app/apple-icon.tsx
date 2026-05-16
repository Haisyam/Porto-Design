import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(160deg, rgba(10,10,10,1) 0%, rgba(45,45,45,1) 100%)",
          borderRadius: 36,
          color: "#ffffff",
          fontSize: 88,
          fontWeight: 700,
          letterSpacing: "-0.06em",
        }}
      >
        H
      </div>
    ),
    size,
  );
}
