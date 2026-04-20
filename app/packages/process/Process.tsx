import { useState } from "react";
import { Section } from "~/packages/shared/Section";
import { colors, easings, fonts, radii } from "~/packages/shared/theme";

interface Step {
  title: string;
  subtitle: string;
  duration: string;
  items: string[];
}

const steps: Step[] = [
  {
    title: "Discovery",
    subtitle: "We’ll dive deep into your personal goals and long-term vision",
    duration: "3-5 days",
    items: [
      "Initial Consultation: Understand the client’s vision, goals, and target audience.",
      "Research: Analyze competitors and industry trends to gather insights.",
      "Define Scope: Set the project’s objectives, deliverables, and timelines.",
    ],
  },
  {
    title: "Design",
    subtitle: "I'll create mockups that bring your brand to life",
    duration: "1-2 weeks",
    items: [
      "Wireframing: Create low-fidelity wireframes to map out the site’s structure.",
      "Style Guide Creation: Develop a design language including colors, fonts, and UI elements.",
      "Prototype Development: Build clickable prototypes for client feedback.",
      "Finalize Design: Approve the final design with detailed mockups for all pages.",
    ],
  },
  {
    title: "Build",
    subtitle: "Using no-code tools, I'll construct your site",
    duration: "1 week",
    items: [
      "Page Construction: Build out the website structure using selected tools.",
      "Content Integration: Import and format content (text, images, videos).",
      "Basic SEO Setup: Optimize on-page elements for search engines.",
    ],
  },
  {
    title: "Launch",
    subtitle: "Your site goes live, ready to make an impact",
    duration: "2-3 days",
    items: [
      "Client Review: Present the site to the client for feedback.",
      "Revisions: Make necessary changes based on client feedback.",
    ],
  },
];

export function Process() {
  const [open, setOpen] = useState<number>(0);

  return (
    <Section
      id="process"
      label="{03} — Process"
      title={<>How it works</>}
    >
      <div style={{ display: "grid", gap: 14 }}>
        {steps.map((s, i) => (
          <Accordion
            key={s.title}
            index={i}
            step={s}
            isOpen={open === i}
            onToggle={() => setOpen(open === i ? -1 : i)}
          />
        ))}
      </div>

      <ProcessStats />
    </Section>
  );
}

function Accordion({
  index,
  step,
  isOpen,
  onToggle,
}: {
  index: number;
  step: Step;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      style={{
        background: colors.surface,
        borderRadius: radii.lg,
        border: `1px solid ${colors.line}`,
        overflow: "hidden",
        transition: `box-shadow .4s ease, transform .4s ${easings.standard}`,
        boxShadow: isOpen ? "0 20px 50px -28px rgba(17,17,17,0.22)" : "none",
      }}
    >
      <button
        onClick={onToggle}
        style={{
          width: "100%",
          display: "grid",
          gridTemplateColumns: "auto 1fr auto auto",
          alignItems: "center",
          gap: 24,
          padding: "24px 28px",
          textAlign: "left",
        }}
      >
        <span
          style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            background: isOpen ? colors.accent : colors.bg,
            border: `1px solid ${colors.line}`,
            fontFamily: fonts.display,
            fontWeight: 800,
            fontSize: 16,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "background-color .3s ease",
          }}
        >
          0{index + 1}
        </span>
        <span
          style={{
            fontFamily: fonts.display,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "-0.01em",
          }}
        >
          {step.title}
        </span>
        <span
          style={{
            fontSize: 13,
            color: colors.muted,
            fontFamily: fonts.mono,
            letterSpacing: "0.06em",
          }}
        >
          /{step.duration}/
        </span>
        <span
          aria-hidden
          style={{
            width: 36,
            height: 36,
            borderRadius: 999,
            border: `1px solid ${colors.line}`,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            transform: isOpen ? "rotate(45deg)" : "rotate(0)",
            transition: `transform .35s ${easings.standard}`,
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M12 5v14M5 12h14" stroke={colors.ink} strokeWidth="2" strokeLinecap="round" />
          </svg>
        </span>
      </button>

      <div
        style={{
          display: "grid",
          gridTemplateRows: isOpen ? "1fr" : "0fr",
          transition: `grid-template-rows .45s ${easings.standard}`,
        }}
      >
        <div style={{ overflow: "hidden" }}>
          <div
            style={{
              padding: "0 28px 28px 92px",
              display: "grid",
              gridTemplateColumns: "1.3fr 1fr",
              gap: 40,
            }}
            className="process-body"
          >
            <h3
              style={{
                margin: 0,
                fontFamily: fonts.display,
                fontSize: 28,
                fontWeight: 700,
                letterSpacing: "-0.02em",
                lineHeight: 1.15,
              }}
            >
              {step.subtitle}
            </h3>
            <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 12 }}>
              {step.items.map((it) => (
                <li
                  key={it}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "auto 1fr",
                    gap: 12,
                    fontSize: 14,
                    lineHeight: 1.55,
                    color: colors.inkSoft,
                  }}
                >
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: 999,
                      background: colors.accent,
                      marginTop: 8,
                    }}
                  />
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
            @media (max-width: 760px) {
              .process-body { grid-template-columns: 1fr !important; padding-left: 28px !important; }
            }
          `,
        }}
      />
    </div>
  );
}

const stats = [
  { value: "95+", unit: "Percent", label: "customer satisfaction" },
  { value: "10+", unit: "Years", label: "of experience" },
  { value: "24+", unit: "Projects", label: "completed" },
];

function ProcessStats() {
  return (
    <div
      style={{
        marginTop: 80,
        padding: "48px 36px",
        background: colors.ink,
        color: "#f8f8f8",
        borderRadius: radii.xl,
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: 24,
        position: "relative",
        overflow: "hidden",
      }}
      className="process-stats"
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: -60,
          right: -60,
          width: 260,
          height: 260,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${colors.accent} 0%, transparent 60%)`,
          opacity: 0.4,
          filter: "blur(10px)",
        }}
      />
      {stats.map((s, i) => (
        <div key={s.label} style={{ position: "relative", zIndex: 1 }}>
          <div
            style={{
              fontFamily: fonts.display,
              fontSize: "clamp(56px, 7vw, 96px)",
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 1,
              background: i === 1
                ? `linear-gradient(180deg, #fff 0%, ${colors.accent} 120%)`
                : undefined,
              WebkitBackgroundClip: i === 1 ? "text" : undefined,
              WebkitTextFillColor: i === 1 ? "transparent" : undefined,
              color: i === 1 ? undefined : "#fff",
            }}
          >
            {s.value}
          </div>
          <div style={{ marginTop: 6, fontSize: 14, color: "#cfcfcf" }}>
            <span style={{ color: "#fff", fontWeight: 600 }}>{s.unit}</span>{" "}
            {s.label}
          </div>
        </div>
      ))}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @media (max-width: 760px) {
              .process-stats { grid-template-columns: 1fr !important; }
            }
          `,
        }}
      />
    </div>
  );
}
