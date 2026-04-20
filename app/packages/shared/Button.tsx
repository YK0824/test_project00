import { useState, type CSSProperties, type ReactNode } from "react";
import { colors, easings, radii } from "./theme";

type Variant = "primary" | "ghost" | "outline";

interface ButtonProps {
  variant?: Variant;
  href?: string;
  children: ReactNode;
  style?: CSSProperties;
  icon?: ReactNode;
  size?: "sm" | "md" | "lg";
}

const sizes: Record<NonNullable<ButtonProps["size"]>, CSSProperties> = {
  sm: { padding: "10px 16px", fontSize: 13, gap: 8 },
  md: { padding: "14px 22px", fontSize: 14, gap: 10 },
  lg: { padding: "18px 28px", fontSize: 15, gap: 12 },
};

export function Button({
  variant = "primary",
  href,
  children,
  style,
  icon,
  size = "md",
}: ButtonProps) {
  const [hover, setHover] = useState(false);

  const base: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.pill,
    fontFamily: '"Manrope", sans-serif',
    fontWeight: 600,
    letterSpacing: 0.1,
    transition: `transform .35s ${easings.standard}, background-color .35s ease, color .35s ease, box-shadow .35s ease`,
    transform: hover ? "translateY(-2px)" : "translateY(0)",
    whiteSpace: "nowrap",
    ...sizes[size],
  };

  const variants: Record<Variant, CSSProperties> = {
    primary: {
      background: hover ? colors.accent : colors.ink,
      color: hover ? colors.ink : "#f3f3f3",
      boxShadow: hover
        ? "0 10px 30px -10px rgba(140,255,46,0.65)"
        : "0 10px 24px -12px rgba(17,17,17,0.45)",
    },
    ghost: {
      background: hover ? colors.ink : "transparent",
      color: hover ? "#f3f3f3" : colors.ink,
      border: `1px solid ${colors.ink}`,
    },
    outline: {
      background: hover ? colors.ink : colors.surface,
      color: hover ? "#f3f3f3" : colors.ink,
      border: `1px solid ${colors.line}`,
      boxShadow: hover ? "0 12px 30px -14px rgba(17,17,17,0.4)" : "none",
    },
  };

  const mergedStyle: CSSProperties = { ...base, ...variants[variant], ...style };

  const inner = (
    <>
      <span>{children}</span>
      {icon && (
        <span
          style={{
            display: "inline-flex",
            transform: hover ? "translateX(4px)" : "translateX(0)",
            transition: `transform .35s ${easings.standard}`,
          }}
        >
          {icon}
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        style={mergedStyle}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        {inner}
      </a>
    );
  }
  return (
    <button
      type="button"
      style={mergedStyle}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {inner}
    </button>
  );
}

export function ArrowRight({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M5 12h14M13 5l7 7-7 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
