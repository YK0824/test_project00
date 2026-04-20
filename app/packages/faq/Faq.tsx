import { useState } from "react";
import { Section } from "~/packages/shared/Section";
import { colors, easings, fonts, radii } from "~/packages/shared/theme";

const faqs = [
  {
    q: "What is your typical project timeline?",
    a: "The timeline for a project typically ranges from 4 to 8 weeks, depending on the scope and complexity. After an initial consultation, I’ll provide a detailed timeline with key milestones so you know what to expect at each stage.",
  },
  {
    q: "Do you offer ongoing maintenance and support?",
    a: "Yes, I offer ongoing maintenance and support packages to ensure your website stays updated and runs smoothly. This includes updates, bug fixes, and any necessary changes as your business grows.",
  },
  {
    q: "Can you work with existing brand guidelines?",
    a: "Absolutely! I’m experienced in working with existing brand guidelines to ensure your website aligns with your established identity. I can seamlessly incorporate your branding while enhancing your digital presence.",
  },
  {
    q: "How do you handle revisions and feedback?",
    a: "Revisions and feedback are a crucial part of the process. I typically offer a set number of revision rounds to refine the design based on your input. I ensure clear communication throughout, so your vision is brought to life effectively.",
  },
  {
    q: "How do I get started?",
    a: "Just reach out! We’ll discuss your needs, create a plan, and get to work on your website.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number>(0);

  return (
    <Section
      id="faq"
      label="{05} — FAQ"
      title={<>Got Questions?</>}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1fr)",
          gap: 12,
        }}
      >
        {faqs.map((f, i) => {
          const active = open === i;
          return (
            <div
              key={f.q}
              style={{
                background: colors.surface,
                border: `1px solid ${active ? colors.ink : colors.line}`,
                borderRadius: radii.md,
                overflow: "hidden",
                transition: "border-color .3s ease",
              }}
            >
              <button
                onClick={() => setOpen(active ? -1 : i)}
                style={{
                  width: "100%",
                  display: "grid",
                  gridTemplateColumns: "56px 1fr auto",
                  alignItems: "center",
                  gap: 16,
                  padding: "20px 22px",
                  textAlign: "left",
                }}
              >
                <span
                  style={{
                    fontFamily: fonts.mono,
                    fontSize: 13,
                    color: active ? colors.ink : colors.muted,
                    letterSpacing: "0.08em",
                  }}
                >
                  0{i + 1}/
                </span>
                <span
                  style={{
                    fontFamily: fonts.display,
                    fontSize: 18,
                    fontWeight: 600,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {f.q}
                </span>
                <span
                  aria-hidden
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 999,
                    border: `1px solid ${colors.line}`,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: active ? colors.accent : "transparent",
                    transform: active ? "rotate(45deg)" : "rotate(0)",
                    transition: `transform .35s ${easings.standard}, background-color .3s ease`,
                  }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 5v14M5 12h14"
                      stroke={colors.ink}
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </button>

              <div
                style={{
                  display: "grid",
                  gridTemplateRows: active ? "1fr" : "0fr",
                  transition: `grid-template-rows .4s ${easings.standard}`,
                }}
              >
                <div style={{ overflow: "hidden" }}>
                  <p
                    style={{
                      margin: 0,
                      padding: "0 22px 22px 78px",
                      fontSize: 15,
                      lineHeight: 1.6,
                      color: colors.inkSoft,
                      maxWidth: 780,
                    }}
                  >
                    {f.a}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
