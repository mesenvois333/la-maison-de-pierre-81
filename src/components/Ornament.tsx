import type { CSSProperties } from "react";

type Variant =
  | "sprig"
  | "sprig-left"
  | "sprig-right"
  | "fleuron"
  | "lavender"
  | "compass"
  | "wheat"
  | "scroll";

type Tone =
  | "ink"
  | "terracotta"
  | "terracotta-deep"
  | "ochre"
  | "ochre-light"
  | "olive"
  | "lavender"
  | "ivory"
  | "linen-deep"
  | "current";

const TONE_VAR: Record<Tone, string> = {
  ink: "var(--ink)",
  terracotta: "var(--terracotta)",
  "terracotta-deep": "var(--terracotta-deep)",
  ochre: "var(--ochre)",
  "ochre-light": "var(--ochre-light)",
  olive: "var(--olive)",
  lavender: "var(--lavender)",
  ivory: "var(--ivory)",
  "linen-deep": "var(--linen-deep)",
  current: "currentColor",
};

export function Ornament({
  variant = "fleuron",
  size = 28,
  tone = "terracotta",
  strokeWidth = 1,
  style,
  ariaHidden = true,
  className,
}: {
  variant?: Variant;
  size?: number;
  tone?: Tone;
  strokeWidth?: number;
  style?: CSSProperties;
  ariaHidden?: boolean;
  className?: string;
}) {
  const stroke = TONE_VAR[tone];
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 64 64",
    fill: "none" as const,
    stroke,
    strokeWidth,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": ariaHidden,
    role: "img" as const,
    className,
    style: { display: "inline-block", verticalAlign: "middle", ...style },
  };

  switch (variant) {
    case "fleuron":
      return (
        <svg {...common}>
          <path d="M32 12c0 6-4 9-9 9 5 1 9 4 9 10 0-6 4-9 9-10-5 0-9-3-9-9z" />
          <path d="M32 32v18" />
          <circle cx="32" cy="54" r="1.6" fill={stroke} stroke="none" />
          <path d="M14 32h4M46 32h4" />
          <path d="M10 32c1.6 0 3-1.4 3-3M54 32c-1.6 0-3-1.4-3-3" />
        </svg>
      );

    case "sprig":
      return (
        <svg {...common} viewBox="0 0 96 32">
          {/* horizontal botanical sprig, symmetrical */}
          <path d="M6 16h84" />
          <path d="M48 16c-4-6-9-9-15-9 0 6 3 11 9 13" />
          <path d="M48 16c-4 6-9 9-15 9 0-6 3-11 9-13" />
          <path d="M48 16c4-6 9-9 15-9 0 6-3 11-9 13" />
          <path d="M48 16c4 6 9 9 15 9 0-6-3-11-9-13" />
          <circle cx="6" cy="16" r="1.4" fill={stroke} stroke="none" />
          <circle cx="90" cy="16" r="1.4" fill={stroke} stroke="none" />
        </svg>
      );

    case "sprig-left":
      // half-sprig pointing right (anchor leaves on left, stem to right)
      return (
        <svg {...common} viewBox="0 0 56 24">
          <path d="M2 12h52" />
          <path d="M14 12c-3-4-7-6-12-6 0 4 2 8 6 10" />
          <path d="M14 12c-3 4-7 6-12 6 0-4 2-8 6-10" />
          <path d="M26 12c-2-3-6-5-10-5" />
          <path d="M26 12c-2 3-6 5-10 5" />
        </svg>
      );

    case "sprig-right":
      return (
        <svg {...common} viewBox="0 0 56 24">
          <path d="M54 12H2" />
          <path d="M42 12c3-4 7-6 12-6 0 4-2 8-6 10" />
          <path d="M42 12c3 4 7 6 12 6 0-4-2-8-6-10" />
          <path d="M30 12c2-3 6-5 10-5" />
          <path d="M30 12c2 3 6 5 10 5" />
        </svg>
      );

    case "lavender":
      return (
        <svg {...common} viewBox="0 0 32 64">
          <path d="M16 60V28" />
          <path d="M16 28c-3-2-5-5-5-9 3 1 5 4 5 7" />
          <path d="M16 28c3-2 5-5 5-9-3 1-5 4-5 7" />
          {/* buds */}
          <circle cx="16" cy="14" r="1.6" fill={stroke} stroke="none" />
          <circle cx="13" cy="18" r="1.2" fill={stroke} stroke="none" />
          <circle cx="19" cy="18" r="1.2" fill={stroke} stroke="none" />
          <circle cx="14" cy="22" r="1.1" fill={stroke} stroke="none" />
          <circle cx="18" cy="22" r="1.1" fill={stroke} stroke="none" />
          <circle cx="16" cy="8" r="1.3" fill={stroke} stroke="none" />
        </svg>
      );

    case "compass":
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="14" />
          <path d="M32 12v40M12 32h40" />
          <path d="M22 22l20 20M42 22L22 42" />
          <circle cx="32" cy="32" r="2.2" fill={stroke} stroke="none" />
        </svg>
      );

    case "wheat":
      return (
        <svg {...common} viewBox="0 0 32 64">
          <path d="M16 60V20" />
          <path d="M16 36c-4-1-7-4-8-9 4 1 7 4 8 8" />
          <path d="M16 36c4-1 7-4 8-9-4 1-7 4-8 8" />
          <path d="M16 28c-4-1-7-4-8-9 4 1 7 4 8 8" />
          <path d="M16 28c4-1 7-4 8-9-4 1-7 4-8 8" />
          <path d="M16 22c-3-1-5-3-6-7 3 1 5 3 6 6" />
          <path d="M16 22c3-1 5-3 6-7-3 1-5 3-6 6" />
        </svg>
      );

    case "scroll":
      return (
        <svg {...common} viewBox="0 0 96 24">
          <path d="M2 12c8-8 16 8 24 0s16-8 24 0 16 8 24 0 16-8 20-4" />
          <circle cx="2" cy="12" r="1.4" fill={stroke} stroke="none" />
          <circle cx="94" cy="12" r="1.4" fill={stroke} stroke="none" />
        </svg>
      );
  }
}

/**
 * Central ornament between two hairlines — drops between sections or above titles.
 */
export function OrnamentRule({
  variant = "fleuron",
  tone = "terracotta",
  size = 28,
  width = 360,
  style,
}: {
  variant?: Variant;
  tone?: Tone;
  size?: number;
  width?: number | string;
  style?: CSSProperties;
}) {
  return (
    <div
      aria-hidden
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "1rem",
        width: typeof width === "number" ? `${width}px` : width,
        maxWidth: "100%",
        margin: "0 auto",
        color: TONE_VAR[tone],
        ...style,
      }}
    >
      <span
        style={{
          flex: 1,
          height: 1,
          background: `linear-gradient(90deg, transparent 0%, currentColor 60%, currentColor 100%)`,
          opacity: 0.45,
        }}
      />
      <Ornament variant={variant} tone="current" size={size} />
      <span
        style={{
          flex: 1,
          height: 1,
          background: `linear-gradient(90deg, currentColor 0%, currentColor 40%, transparent 100%)`,
          opacity: 0.45,
        }}
      />
    </div>
  );
}

/**
 * Corner flourish — absolute-positioned hairline brackets with a small leaf at the apex.
 * Wrap inside a `position: relative` parent.
 */
export function OrnamentCorners({
  inset = 14,
  size = 22,
  tone = "terracotta",
  opacity = 0.55,
}: {
  inset?: number;
  size?: number;
  tone?: Tone;
  opacity?: number;
}) {
  const color = TONE_VAR[tone];
  const corner = (rotate: string, pos: CSSProperties) => (
    <svg
      aria-hidden
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={1}
      strokeLinecap="round"
      style={{
        position: "absolute",
        transform: `rotate(${rotate})`,
        opacity,
        pointerEvents: "none",
        ...pos,
      }}
    >
      <path d="M2 12h10" />
      <path d="M12 2v10" />
      <path d="M12 12c-2-1-3-3-3-5 2 0 4 2 5 4" />
    </svg>
  );
  return (
    <>
      {corner("0deg",   { top: inset, left: inset })}
      {corner("90deg",  { top: inset, right: inset })}
      {corner("270deg", { bottom: inset, left: inset })}
      {corner("180deg", { bottom: inset, right: inset })}
    </>
  );
}
