import type { CSSProperties, ReactNode } from "react";
import { colors, CONTENT_MAX, space } from "./theme";

interface SectionProps {
  id?: string;
  label?: string;       // e.g. "{01} — Featured projects"
  title?: ReactNode;    // large section title
  aside?: ReactNode;    // right-side CTA / meta
  children: ReactNode;
  background?: string;
  style?: CSSProperties;
  padTop?: boolean;
  padBottom?: boolean;
}

export function Section({
  id,
  label,
  title,
  aside,
  children,
  background = "transparent",
  style,
  padTop = true,
  padBottom = true,
}: SectionProps) {
  return (
    <section
      id={id}
      style={{
        background,
        paddingTop: padTop ? space.section : 0,
        paddingBottom: padBottom ? space.section : 0,
        ...style,
      }}
    >
      <div
        style={{
          maxWidth: CONTENT_MAX,
          margin: "0 auto",
          padding: "0 24px",
        }}
      >
        {(label || title || aside) && (
          <header
            style={{
              display: "grid",
              gridTemplateColumns: "1fr auto",
              alignItems: "end",
              gap: 24,
              marginBottom: 56,
            }}
          >
            <div>
              {label && (
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "6px 12px",
                    border: `1px solid ${colors.line}`,
                    borderRadius: 999,
                    fontSize: 12,
                    fontWeight: 500,
                    color: colors.inkSoft,
                    background: colors.surface,
                    marginBottom: 24,
                  }}
                >
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: 999,
                      background: colors.accent,
                      animation: "ws-pulse 1.8s ease-in-out infinite",
                    }}
                  />
                  {label}
                </div>
              )}
              {title && (
                <h2
                  style={{
                    fontFamily: '"Manrope", sans-serif',
                    fontSize: "clamp(32px, 5vw, 64px)",
                    fontWeight: 700,
                    lineHeight: 1.05,
                    letterSpacing: "-0.02em",
                    margin: 0,
                    maxWidth: 820,
                  }}
                >
                  {title}
                </h2>
              )}
            </div>
            {aside && <div>{aside}</div>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
