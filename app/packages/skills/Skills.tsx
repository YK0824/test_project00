import { useEffect, useRef, useState } from "react";
import { Section } from "~/packages/shared/Section";
import { colors, easings, fonts, radii } from "~/packages/shared/theme";

interface Tool {
  name: string;
  tagline: string;
  score: number;
  icon: string;
  accent: string;
}

const tools: Tool[] = [
  { name: "Framer",          tagline: "No-code website builder",          score: 80, icon: "F", accent: "#111111" },
  { name: "Figma",           tagline: "Leading collaborative design tool", score: 90, icon: "◇", accent: "#f24e1e" },
  { name: "Adobe Photoshop", tagline: "Raster graphics editor by Adobe",   score: 60, icon: "Ps", accent: "#31a8ff" },
];

const tags = [
  "E-commerce",
  "Corporate website",
  "Landing page",
  "Blog",
  "Social network",
  "Portfolio",
  "SaaS",
  "Mobile app",
];

export function Skills() {
  return (
    <Section
      id="skills"
      label="{02} — Tools & Skills"
      title={<>My creative toolbox</>}
      background={colors.surface}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 20,
        }}
        className="skills-grid"
      >
        {tools.map((t, i) => (
          <ToolCard key={t.name} tool={t} delay={i * 120} />
        ))}
      </div>

      <div style={{ marginTop: 40 }}>
        <Marquee items={tags} />
        <Marquee items={tags} reverse />
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
            @media (max-width: 900px) {
              .skills-grid { grid-template-columns: 1fr !important; }
            }
          `,
        }}
      />
    </Section>
  );
}

function ToolCard({ tool, delay }: { tool: Tool; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          setTimeout(() => setProgress(tool.score), delay);
          const startTs = performance.now();
          const duration = 1400;
          const tick = (now: number) => {
            const t = Math.min(1, (now - startTs) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            setCount(Math.round(tool.score * eased));
            if (t < 1) requestAnimationFrame(tick);
          };
          setTimeout(() => requestAnimationFrame(tick), delay);
          io.disconnect();
        }
      }
    }, { threshold: 0.35 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [tool.score, delay]);

  return (
    <div
      ref={ref}
      style={{
        background: colors.bg,
        border: `1px solid ${colors.line}`,
        borderRadius: radii.lg,
        padding: 28,
        display: "flex",
        flexDirection: "column",
        gap: 22,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: 14,
            background: tool.accent,
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: fonts.display,
            fontWeight: 800,
            fontSize: 20,
            letterSpacing: "-0.04em",
          }}
        >
          {tool.icon}
        </div>
        <div>
          <h3
            style={{
              margin: 0,
              fontFamily: fonts.display,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "-0.01em",
            }}
          >
            {tool.name}
          </h3>
          <p style={{ margin: "4px 0 0", fontSize: 13, color: colors.muted }}>
            {tool.tagline}
          </p>
        </div>
      </div>

      <div>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "space-between",
            marginBottom: 10,
          }}
        >
          <span style={{ fontSize: 12, color: colors.muted, letterSpacing: "0.08em", textTransform: "uppercase" }}>
            Proficiency
          </span>
          <span
            style={{
              fontFamily: fonts.display,
              fontSize: 34,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: colors.ink,
            }}
          >
            {count}
            <span style={{ fontSize: 16, color: colors.muted, marginLeft: 2 }}>%</span>
          </span>
        </div>
        <div
          style={{
            height: 8,
            borderRadius: 999,
            background: colors.line,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${progress}%`,
              background: `linear-gradient(90deg, ${colors.ink} 0%, ${colors.accent} 100%)`,
              transition: `width 1.4s ${easings.emphasized}`,
              borderRadius: 999,
            }}
          />
        </div>
      </div>
    </div>
  );
}

function Marquee({ items, reverse }: { items: string[]; reverse?: boolean }) {
  const row = [...items, ...items];
  return (
    <div
      style={{
        overflow: "hidden",
        maskImage:
          "linear-gradient(90deg, transparent, black 10%, black 90%, transparent)",
        WebkitMaskImage:
          "linear-gradient(90deg, transparent, black 10%, black 90%, transparent)",
        padding: "14px 0",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: 14,
          width: "max-content",
          animation: `${reverse ? "ws-marquee-reverse" : "ws-marquee"} 32s linear infinite`,
        }}
      >
        {row.map((t, i) => (
          <span
            key={i}
            style={{
              padding: "10px 18px",
              borderRadius: 999,
              border: `1px solid ${colors.line}`,
              background: colors.bg,
              fontSize: 14,
              fontWeight: 500,
              color: colors.inkSoft,
              whiteSpace: "nowrap",
            }}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
