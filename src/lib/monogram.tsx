import { ImageResponse } from "next/og";

/** The navbar wordmark reduced to "L." for browser tabs and home screens. */
export function monogram(size: number) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0a0a",
          color: "#f5f0eb",
          fontSize: size * 0.72,
          fontWeight: 700,
        }}
      >
        <span>L</span>
        <span style={{ color: "#ff5c28" }}>.</span>
      </div>
    ),
    { width: size, height: size },
  );
}
