import { useState } from "react";
import { motion } from "framer-motion";
import { Button, ArrowRight } from "~/packages/shared/Button";
import { CardRing } from "~/packages/hero/CardRing";
import { colors, CONTENT_MAX, easings, fonts } from "~/packages/shared/theme";

const stats = [
  { value: "8+", label: "years of experience" },
  { value: ">95%", label: "client retention rate" },
  { value: "18", label: "satisfied clients" },
  { value: "14", label: "projects finished" },
];

const headlineWords = ["Turning", "ideas", "into", "Reality"];

const tickerPairs: Array<[string, string]> = [
  ["Hi! I'm", "Andrew Scott"],
  ["a", "Digital Designer"],
  ["from", "Boston"],
];

export function Hero() {
  return (
    <section
      id="top"
      style={{
        position: "relative",
        overflow: "visible",
        paddingTop: 64,
        paddingBottom: 120,
      }}
    >
      {/* Dotted background */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(17,17,17,0.08) 1px, transparent 0)",
          backgroundSize: "24px 24px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 40%, black 50%, transparent 85%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 40%, black 50%, transparent 85%)",
        }}
      />

      <div
        style={{
          maxWidth: CONTENT_MAX,
          margin: "0 auto",
          padding: "0 24px",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Availability pill + avatar row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            marginBottom: 56,
            animation: "ws-fade-up .9s both",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <Avatar src="/images/avatar-andrew.jpg" />
            <Avatar src="/images/avatar-hero.jpg" offset={-12} />
            <Avatar src="/images/avatar-sarah.jpg" offset={-12} />
          </div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 14px",
              borderRadius: 999,
              background: colors.surface,
              border: `1px solid ${colors.line}`,
              fontSize: 13,
              fontWeight: 500,
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: 999,
                background: colors.accent,
                boxShadow: `0 0 0 4px ${colors.accent}33`,
                animation: "ws-pulse 1.6s ease-in-out infinite",
              }}
            />
            Available for freelance
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr) minmax(0, 0.85fr)",
            gap: 40,
            alignItems: "start",
          }}
          className="hero-grid"
        >
          {/* Left: headline */}
          <div>
            <p
              style={{
                fontFamily: fonts.body,
                fontSize: 14,
                color: colors.muted,
                textTransform: "uppercase",
                letterSpacing: "0.18em",
                margin: 0,
                marginBottom: 22,
              }}
            >
              (2018 — Present)
            </p>

            <h1
              style={{
                fontFamily: fonts.display,
                fontSize: "clamp(48px, 8.2vw, 128px)",
                lineHeight: 0.96,
                fontWeight: 800,
                letterSpacing: "-0.035em",
                margin: 0,
                color: colors.ink,
              }}
            >
              {headlineWords.map((w, i) => (
                <span
                  key={w}
                  style={{
                    display: "inline-block",
                    marginRight: "0.28em",
                    opacity: 0,
                    animation: `ws-fade-up .9s ${easings.emphasized} ${
                      i * 0.08
                    }s forwards`,
                  }}
                >
                  {w}
                </span>
              ))}
            </h1>

            <p
              style={{
                marginTop: 28,
                maxWidth: 520,
                fontSize: 16,
                lineHeight: 1.55,
                color: colors.inkSoft,
                animation: "ws-fade-up 1s .6s both",
              }}
            >
              I’m dedicated to crafting websites that bring your ideas to life,
              combining design and development to deliver fast, impactful
              results.
            </p>

            <div
              style={{
                marginTop: 32,
                display: "flex",
                gap: 14,
                flexWrap: "wrap",
                animation: "ws-fade-up 1s .8s both",
              }}
            >
              <Button href="#projects" icon={<ArrowRight />} size="lg">
                See what I can do
              </Button>
              <Button href="#contact" variant="outline" size="lg">
                hello@andrew.design
              </Button>
            </div>
          </div>

          {/* Right: interactive 3D card ring + draggable intro card */}
          <div
            style={{
              position: "relative",
              minHeight: 620,
              animation: "ws-fade-up 1s .3s both",
            }}
          >
            {/* Ring lives in its own bounded box so cards never overlap the intro card */}
            <div style={{ position: "relative", height: 460 }}>
              <CardRing />
            </div>

            {/* Draggable intro card anchored below the ring */}
            <DraggableIntroCard />
          </div>
        </div>

        {/* Stats strip */}
        <div
          style={{
            marginTop: 96,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: 24,
            borderTop: `1px solid ${colors.line}`,
            borderBottom: `1px solid ${colors.line}`,
            padding: "28px 0",
          }}
          className="ws-reveal"
        >
          {stats.map((s) => (
            <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span
                style={{
                  fontFamily: fonts.display,
                  fontSize: 40,
                  fontWeight: 800,
                  letterSpacing: "-0.03em",
                  color: colors.ink,
                }}
              >
                {s.value}
              </span>
              <span
                aria-hidden
                style={{
                  width: 1,
                  height: 28,
                  background: colors.line,
                }}
              />
              <span style={{ fontSize: 13, color: colors.muted, maxWidth: 150, lineHeight: 1.3 }}>
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
            @media (max-width: 900px) {
              .hero-grid { grid-template-columns: 1fr !important; }
            }
          `,
        }}
      />
    </section>
  );
}

function DraggableIntroCard() {
  const [dragged, setDragged] = useState(false);

  return (
    <motion.div
      drag
      dragMomentum={false}
      dragElastic={0.08}
      dragTransition={{ bounceStiffness: 320, bounceDamping: 26 }}
      whileHover={{ scale: 1.015 }}
      whileTap={{ scale: 0.985 }}
      whileDrag={{
        scale: 1.04,
        boxShadow: "0 40px 90px -28px rgba(17,17,17,0.35)",
        cursor: "grabbing",
      }}
      onDragStart={() => setDragged(true)}
      style={{
        position: "absolute",
        left: 0,
        top: 480,
        width: "min(340px, 86%)",
        background: colors.surface,
        border: `1px solid ${colors.line}`,
        borderRadius: 20,
        padding: "16px 18px 18px",
        boxShadow: "0 20px 60px -24px rgba(17,17,17,0.25)",
        zIndex: 200,
        cursor: "grab",
        touchAction: "none",
        userSelect: "none",
        WebkitUserSelect: "none",
      }}
    >
      {/* Drag handle strip */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: 8,
          left: "50%",
          transform: "translateX(-50%)",
          width: 36,
          height: 4,
          borderRadius: 999,
          background: colors.line,
        }}
      />

      <div
        style={{
          fontSize: 12,
          color: colors.muted,
          textTransform: "uppercase",
          letterSpacing: "0.16em",
          marginTop: 6,
          marginBottom: 8,
        }}
      >
        Alice Chang
      </div>

      <div style={{ fontSize: 13, color: colors.inkSoft, lineHeight: 1.5 }}>
        Web-designer, developer
      </div>

      <div style={{ marginTop: 12, display: "grid", gap: 6 }}>
        {tickerPairs.map(([left, right]) => (
          <div
            key={left}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: 12,
            }}
          >
            <span style={{ color: colors.muted }}>{left}</span>
            <span style={{ fontWeight: 600 }}>{right}</span>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: 12,
          paddingTop: 10,
          borderTop: `1px solid ${colors.line}`,
          fontSize: 11,
          color: colors.muted,
          display: "flex",
          alignItems: "center",
          gap: 6,
        }}
      >
        <span style={{ opacity: 0.7 }}>
          {dragged
            ? "Tip · drop anywhere — you can always pick me up again"
            : "Tip · drag me around, spin the ring, click any card"}
        </span>
      </div>
    </motion.div>
  );
}

function Avatar({ src, offset = 0 }: { src: string; offset?: number }) {
  return (
    <span
      style={{
        width: 38,
        height: 38,
        borderRadius: 999,
        overflow: "hidden",
        border: "2px solid #f8f8f8",
        boxShadow: "0 4px 10px rgba(17,17,17,0.1)",
        marginLeft: offset,
        display: "inline-block",
      }}
    >
      <img
        src={src}
        alt=""
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </span>
  );
}
