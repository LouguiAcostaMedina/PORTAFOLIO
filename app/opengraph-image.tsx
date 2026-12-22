import { ImageResponse } from "next/og";

export const alt =
  "Andre Acosta Medina | AcostaDev - Software Developer";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          backgroundColor: "#0B1020",
          backgroundImage:
            "linear-gradient(135deg, #0B1020 0%, #16283D 100%)",
          color: "#F8FAFC",
          padding: "65px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 36,
            fontWeight: 700,
            color: "#5EEAD4",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 65,
              height: 65,
              backgroundColor: "#5EEAD4",
              color: "#0B1020",
              borderRadius: 14,
              marginRight: 20,
            }}
          >
            A
          </div>
          AcostaDev
        </div>

        <div
          style={{
            display: "flex",
            width: "100%",
            height: 2,
            backgroundColor: "#334155",
            marginTop: 35,
            marginBottom: 35,
          }}
        />

        <div
          style={{
            display: "flex",
            fontSize: 65,
            fontWeight: 700,
          }}
        >
          Andre Acosta Medina
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 42,
            color: "#5EEAD4",
            marginTop: 15,
          }}
        >
          Software Developer
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 27,
            color: "#CBD5E1",
            marginTop: 25,
          }}
        >
          Full Stack · Backend · Software Architecture
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 24,
            color: "#94A3B8",
            marginTop: 50,
          }}
        >
          acostadev.dev
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
