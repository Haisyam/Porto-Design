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
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(160deg, rgba(10,10,10,1) 0%, rgba(45,45,45,1) 100%)",
          borderRadius: 16,
          color: "#ffffff",
          fontSize: 32,
          fontWeight: 700,
          letterSpacing: "-0.04em",
        }}
      >
        H
      </div>
    ),
    size,
  );
}
