import { useState } from "react";
import { Link } from "@remix-run/react";
import { ArrowRight } from "~/packages/shared/Button";
import { colors, easings, fonts, radii } from "~/packages/shared/theme";

export interface ListCardData {
  slug: string;
  title: string;
  client: string;
  date: string;
  kind: string;
  summary: string;
  cover: string;
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function ProjectListCard({ p, index }: { p: ListCardData; index: number }) {
  const [hover, setHover] = useState(false);
  const flipped = index % 2 === 1;

  return (
    <Link
      to={`/projects/${p.slug}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="ws-reveal"
      style={{
        display: "grid",
        gridTemplateColumns: flipped ? "minmax(0,1fr) 1.15fr" : "1.15fr minmax(0,1fr)",
        gap: 32,
        alignItems: "stretch",
        background: colors.surface,
        borderRadius: radii.lg,
        border: `1px solid ${colors.line}`,
        overflow: "hidden",
        transition: `transform .5s ${easings.standard}, box-shadow .5s ease`,
        transform: hover ? "translateY(-4px)" : "translateY(0)",
        boxShadow: hover
          ? "0 30px 70px -30px rgba(17,17,17,0.3)"
          : "0 8px 24px -18px rgba(17,17,17,0.18)",
      }}
    >
      <div
        style={{
          order: flipped ? 2 : 1,
          position: "relative",
          aspectRatio: "4 / 3",
          overflow: "hidden",
          background: "#e8e8e8",
        }}
      >
        <img
          src={p.cover}
          alt={p.title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: hover ? "scale(1.05)" : "scale(1)",
            transition: `transform .8s ${easings.standard}`,
          }}
        />
        <span
          style={{
            position: "absolute",
            top: 18,
            left: 18,
            padding: "6px 12px",
            borderRadius: 999,
            background: "rgba(17,17,17,0.78)",
            color: "#fff",
            fontSize: 12,
            fontWeight: 500,
            backdropFilter: "blur(6px)",
          }}
        >
          {formatDate(p.date)}
        </span>
      </div>

      <div
        style={{
          order: flipped ? 1 : 2,
          padding: "36px 34px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 24,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: fonts.mono,
              fontSize: 12,
              letterSpacing: "0.08em",
              color: colors.muted,
              marginBottom: 14,
              textTransform: "uppercase",
            }}
          >
            {"{ " + p.title + " }"}
          </div>
          <h3
            style={{
              margin: 0,
              fontFamily: fonts.display,
              fontSize: "clamp(26px, 3vw, 36px)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              lineHeight: 1.08,
            }}
          >
            {p.client}
          </h3>
          <p
            style={{
              margin: "18px 0 0",
              fontSize: 16,
              lineHeight: 1.55,
              color: colors.inkSoft,
              maxWidth: 520,
            }}
          >
            {p.summary}
          </p>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
          }}
        >
          <span
            style={{
              fontSize: 13,
              color: colors.muted,
              border: `1px solid ${colors.line}`,
              padding: "6px 12px",
              borderRadius: 999,
            }}
          >
            {p.kind}
          </span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              fontWeight: 600,
              fontSize: 14,
              color: colors.ink,
            }}
          >
            Learn more
            <span
              style={{
                width: 32,
                height: 32,
                borderRadius: 999,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                background: hover ? colors.accent : colors.bg,
                border: `1px solid ${colors.line}`,
                transform: hover ? "rotate(-45deg)" : "rotate(0)",
                transition: `transform .4s ${easings.standard}, background-color .3s ease`,
              }}
            >
              <ArrowRight />
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}
