import { Section } from "~/packages/shared/Section";
import { colors, fonts, radii } from "~/packages/shared/theme";

interface Review {
  rating: string;
  quote: string;
  author: string;
  avatar?: string;
}

const reviews: Review[] = [
  {
    rating: "4.5",
    quote:
      "Andrew transformed my business idea into a stunning website in just two weeks, and I couldn't be happier! His attention to detail and quick turnaround time were impressive.",
    author: "Andrew Mathews",
    avatar: "/images/avatar-andrew.jpg",
  },
  {
    rating: "5.0",
    quote:
      "Attention to detail is evident in the responsive layouts, ensuring seamless performance across all devices.",
    author: "Sarah Taller",
    avatar: "/images/avatar-sarah.jpg",
  },
  {
    rating: "5.0",
    quote: "Pleasure to work with, 5 stars, can't recommend enough!",
    author: "Tyler Stars",
    avatar: "/images/avatar-boston.jpg",
  },
  {
    rating: "5.0",
    quote:
      "Emily delivered a complex web application ahead of schedule. Her coding prowess and problem-solving abilities were evident in the seamless functionality and robust features she implemented.",
    author: "Emily Desire",
    avatar: "/images/avatar-hero.jpg",
  },
  {
    rating: "5.0",
    quote:
      "Tom's redesign of our outdated website was nothing short of miraculous. He modernized our online presence while maintaining our core identity. The positive feedback from our clients has been overwhelming.",
    author: "Tom Shawn",
    avatar: "/images/avatar-hero-bg.jpg",
  },
];

export function Testimonials() {
  return (
    <Section
      id="testimonials"
      label="{04} — Testimonials"
      title={
        <>
          Don’t take my
          <br />
          word for it
          <span style={{ color: colors.muted, fontWeight: 400, marginLeft: 12 }}>
            * Take theirs
          </span>
        </>
      }
      background={colors.surface}
    >
      <div
        style={{
          overflow: "hidden",
          maskImage: "linear-gradient(90deg, transparent, black 6%, black 94%, transparent)",
          WebkitMaskImage: "linear-gradient(90deg, transparent, black 6%, black 94%, transparent)",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: 20,
            width: "max-content",
            animation: "ws-marquee 45s linear infinite",
          }}
        >
          {[...reviews, ...reviews].map((r, i) => (
            <ReviewCard key={i} r={r} />
          ))}
        </div>
      </div>
    </Section>
  );
}

function ReviewCard({ r }: { r: Review }) {
  return (
    <article
      style={{
        width: 380,
        flexShrink: 0,
        background: colors.bg,
        border: `1px solid ${colors.line}`,
        borderRadius: radii.lg,
        padding: 28,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: 24,
        minHeight: 260,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span
          style={{
            fontFamily: fonts.display,
            fontSize: 28,
            fontWeight: 800,
            letterSpacing: "-0.02em",
          }}
        >
          {r.rating}
        </span>
        <span style={{ fontSize: 13, color: colors.muted }}>/ 5</span>
        <div style={{ display: "flex", gap: 2, marginLeft: 8 }}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} filled={i < Math.floor(Number(r.rating))} />
          ))}
        </div>
      </div>

      <p
        style={{
          margin: 0,
          fontSize: 16,
          lineHeight: 1.5,
          color: colors.ink,
          fontWeight: 500,
        }}
      >
        {`“${r.quote}”`}
      </p>

      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {r.avatar && (
          <span
            style={{
              width: 36,
              height: 36,
              borderRadius: 999,
              overflow: "hidden",
              border: `2px solid ${colors.surface}`,
              boxShadow: "0 2px 8px rgba(17,17,17,0.12)",
            }}
          >
            <img
              src={r.avatar}
              alt=""
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </span>
        )}
        <span style={{ fontSize: 14, fontWeight: 600 }}>{r.author}</span>
      </div>
    </article>
  );
}

function Star({ filled }: { filled: boolean }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill={filled ? colors.accent : "none"}>
      <path
        d="m12 2 2.9 6.6 7.1.7-5.4 4.8 1.6 7-6.2-3.8L5.8 21l1.6-7L2 9.3l7.1-.7L12 2Z"
        stroke={filled ? colors.accent : colors.line}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}
