import { ImageResponse } from "next/og";
import posters from "@/data/posters";
import { siteConfig } from "@/data/site";

export const alt = `${siteConfig.name} Open Graph Image`;

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  const categories = Array.from(new Set(posters.map((poster) => poster.category)))
    .slice(0, 3)
    .join(" / ");

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          padding: "48px",
          background:
            "linear-gradient(135deg, #f8f8f8 0%, #ececec 55%, #f3f3f3 100%)",
          color: "#0a0a0a",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            width: "100%",
            height: "100%",
            borderRadius: "36px",
            border: "1px solid rgba(10,10,10,0.08)",
            background: "rgba(255,255,255,0.9)",
            boxShadow: "0 24px 80px rgba(10,10,10,0.10)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              width: "64%",
              padding: "56px",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "18px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  fontSize: "24px",
                  color: "#525252",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    width: "12px",
                    height: "12px",
                    borderRadius: "999px",
                    background: "#0a0a0a",
                  }}
                />
                <div style={{ display: "flex" }}>{siteConfig.shortName}</div>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                  fontSize: "76px",
                  lineHeight: 1,
                  fontWeight: 700,
                  letterSpacing: "-0.05em",
                }}
              >
                <div style={{ display: "flex" }}>Design</div>
                <div style={{ display: "flex" }}>Portfolio</div>
              </div>

              <div
                style={{
                  display: "flex",
                  maxWidth: "560px",
                  fontSize: "28px",
                  lineHeight: 1.45,
                  color: "#525252",
                }}
              >
                Kumpulan poster, publikasi acara, dan konten visual untuk event,
                organisasi, dan media sosial.
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  fontSize: "24px",
                  color: "#525252",
                }}
              >
                <div style={{ display: "flex" }}>{posters.length}+ poster</div>
                <div style={{ display: "flex" }}>/</div>
                <div style={{ display: "flex" }}>{categories}</div>
              </div>
              <div
                style={{
                  display: "flex",
                  fontSize: "22px",
                  color: "#737373",
                }}
              >
                {siteConfig.instagramHandle}
              </div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              width: "36%",
              alignItems: "center",
              justifyContent: "center",
              background:
                "linear-gradient(160deg, rgba(10,10,10,0.98) 0%, rgba(38,38,38,0.94) 100%)",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                width: "248px",
                height: "348px",
                padding: "28px",
                borderRadius: "34px",
                background:
                  "linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(244,244,244,1) 100%)",
                boxShadow: "0 24px 60px rgba(0,0,0,0.24)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    width: "64px",
                    height: "64px",
                    borderRadius: "24px",
                    background: "#0a0a0a",
                    color: "#ffffff",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "38px",
                    fontWeight: 700,
                  }}
                >
                  H
                </div>
                <div
                  style={{
                    display: "flex",
                    fontSize: "18px",
                    color: "#737373",
                  }}
                >
                  2026
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    fontSize: "38px",
                    lineHeight: 1.05,
                    fontWeight: 700,
                    letterSpacing: "-0.04em",
                  }}
                >
                  Poster Collection
                </div>
                <div
                  style={{
                    display: "flex",
                    fontSize: "18px",
                    lineHeight: 1.5,
                    color: "#525252",
                  }}
                >
                  Event publication, campus design, and social content.
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  gap: "8px",
                  flexWrap: "wrap",
                }}
              >
                {Array.from(new Set(posters.map((poster) => poster.category)))
                  .slice(0, 2)
                  .map((category) => (
                    <div
                      key={category}
                      style={{
                        display: "flex",
                        padding: "8px 14px",
                        borderRadius: "999px",
                        border: "1px solid rgba(10,10,10,0.1)",
                        fontSize: "15px",
                        color: "#404040",
                      }}
                    >
                      {category}
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
