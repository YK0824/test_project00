import type { CSSProperties } from "react";
import { Section } from "~/packages/shared/Section";
import { Button, ArrowRight } from "~/packages/shared/Button";
import { colors, CONTENT_MAX, fonts, radii } from "~/packages/shared/theme";

const socials = [
  { label: "Twitter/X", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "Dribbble",  href: "#" },
  { label: "Behance",   href: "#" },
];

export function Contact() {
  return (
    <Section
      id="contact"
      label="{06} — Contact me"
      title={<>I’m all over the internet</>}
      aside={<Button href="mailto:hello@andrew.design" icon={<ArrowRight />}>Get in touch</Button>}
      background={colors.surface}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 16,
        }}
        className="contact-grid"
      >
        {socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            style={{
              padding: "22px 22px",
              border: `1px solid ${colors.line}`,
              borderRadius: radii.lg,
              background: colors.bg,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              transition: "background-color .3s ease, color .3s ease, transform .3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = colors.ink;
              e.currentTarget.style.color = "#fff";
              e.currentTarget.style.transform = "translateY(-4px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = colors.bg;
              e.currentTarget.style.color = colors.ink;
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <span style={{ fontFamily: fonts.display, fontSize: 18, fontWeight: 700 }}>
              {s.label}
            </span>
            <ArrowRight />
          </a>
        ))}
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
            @media (max-width: 900px) {
              .contact-grid { grid-template-columns: repeat(2, 1fr) !important; }
            }
            @media (max-width: 520px) {
              .contact-grid { grid-template-columns: 1fr !important; }
            }
          `,
        }}
      />
    </Section>
  );
}

const footerStats = [
  { value: "8+",    label: "years of experience" },
  { value: ">95%",  label: "client retention rate" },
  { value: "18",    label: "satisfied clients" },
  { value: "14",    label: "projects finished" },
];

// 1:1 replica of the closing footer on webstacked.framer.website:
//   1. Utility bar — stats · Available pill · Back to top
//   2. Headline (left column) + "Let's make an impact" label
//   3. Right column — unified contact card with Andrew intro, social icons,
//      big email, tagline and "Book a call" CTA
//   4. Legal bar — Webstack · copyright · Built in Remix
export function Footer() {
  return (
    <footer
      style={{
        position: "relative",
        overflow: "hidden",
        background: colors.ink,
        color: "#f4f4f4",
        paddingTop: 72,
        paddingBottom: 40,
      }}
    >
      {/* Dotted background + bottom green halo */}
      <div aria-hidden style={footerDotsStyle} />
      <div aria-hidden style={footerHaloStyle} />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: CONTENT_MAX,
          margin: "0 auto",
          padding: "0 24px",
        }}
      >
        {/* ── Utility bar ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr) auto auto",
            gap: 24,
            alignItems: "center",
            paddingBottom: 32,
            borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}
          className="footer-utility"
        >
          <ul
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "flex",
              flexWrap: "wrap",
              gap: 24,
              fontSize: 12,
              color: "#9d9d9d",
            }}
            className="footer-stats"
          >
            {footerStats.map((s) => (
              <li key={s.label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span
                  style={{
                    fontFamily: fonts.display,
                    fontSize: 15,
                    fontWeight: 700,
                    color: "#fff",
                  }}
                >
                  {s.value}
                </span>
                <span style={{ opacity: 0.55 }}>/</span>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>

          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 12px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.12)",
              background: "rgba(255,255,255,0.04)",
              fontSize: 12,
              fontWeight: 500,
              color: "#d9d9d9",
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: 999,
                background: colors.accent,
                boxShadow: `0 0 0 4px ${colors.accent}22`,
                animation: "ws-pulse 1.8s ease-in-out infinite",
              }}
            />
            Available for freelance
          </span>

          <a
            href="#top"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 14px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.14)",
              fontSize: 13,
              fontWeight: 500,
              color: "#f4f4f4",
              transition: "background-color .3s ease, transform .3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.08)";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <BackToTopIcon />
            Back to top
          </a>
        </div>

        {/* ── Main CTA grid ── */}
        <div
          style={{
            marginTop: 72,
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.05fr) minmax(0, 0.95fr)",
            gap: 48,
            alignItems: "start",
          }}
          className="footer-main"
        >
          {/* Left: label + hero headline */}
          <div>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 14px",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.14)",
                background: "rgba(255,255,255,0.04)",
                fontSize: 12,
                fontWeight: 500,
                letterSpacing: "0.04em",
                color: "#d9d9d9",
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: 999,
                  background: colors.accent,
                }}
              />
              Let’s make an impact
            </span>

            <h2
              style={{
                margin: "24px 0 0",
                fontFamily: fonts.display,
                fontSize: "clamp(48px, 7vw, 88px)",
                fontWeight: 800,
                letterSpacing: "-0.035em",
                lineHeight: 1.0,
                color: "#f8f8f8",
                textAlign: "left",
              }}
            >
              Let’s create
              <br />
              something
              <br />
              extraordinary
              <span style={{ color: colors.accent }}>.</span>
              <br />
              <span style={{ color: "#8a8a8a", fontWeight: 500 }}>together.</span>
            </h2>
          </div>

          {/* Right: unified contact card */}
          <ContactCard />
        </div>

        {/* ── Legal bar ── */}
        <div
          style={{
            marginTop: 72,
            paddingTop: 28,
            borderTop: "1px solid rgba(255,255,255,0.08)",
            display: "grid",
            gridTemplateColumns: "auto 1fr auto",
            alignItems: "center",
            gap: 24,
          }}
          className="footer-legal"
        >
          <a
            href="#top"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              fontFamily: fonts.display,
              fontWeight: 700,
              fontSize: 18,
              letterSpacing: "-0.01em",
              color: "#fff",
            }}
          >
            <span
              style={{
                width: 28,
                height: 28,
                borderRadius: 8,
                background: colors.accent,
                color: colors.ink,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 15,
                fontWeight: 800,
              }}
            >
              W
            </span>
            Webstack
          </a>

          <span
            style={{
              fontSize: 12,
              color: "#8a8a8a",
              textAlign: "center",
            }}
          >
            Copyright © Web Design and Development, 2026
          </span>

          <span
            style={{
              fontSize: 12,
              color: "#8a8a8a",
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            Built in
            <span style={{ color: "#f0f0f0", fontWeight: 600 }}>Remix</span>
          </span>
        </div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
            @media (max-width: 900px) {
              .footer-utility {
                grid-template-columns: 1fr !important;
                row-gap: 20px;
              }
              .footer-stats { justify-content: flex-start; }
              .footer-main { grid-template-columns: 1fr !important; }
              .footer-legal {
                grid-template-columns: 1fr !important;
                text-align: center;
                justify-items: center;
              }
            }
          `,
        }}
      />
    </footer>
  );
}

// ─────────────────────────────────────────────────────────────

function ContactCard() {
  const divider: CSSProperties = {
    height: 1,
    background: "rgba(255,255,255,0.08)",
    margin: "24px 0",
  };

  return (
    <div
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: radii.lg,
        padding: 28,
        boxShadow: "0 40px 90px -40px rgba(0,0,0,0.8)",
        backdropFilter: "blur(4px)",
      }}
    >
      {/* Andrew intro + socials */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "auto 1fr auto",
          alignItems: "center",
          gap: 16,
        }}
      >
        <span
          style={{
            width: 56,
            height: 56,
            borderRadius: 999,
            overflow: "hidden",
            border: "2px solid rgba(255,255,255,0.14)",
            flexShrink: 0,
          }}
        >
          <img
            src="/images/avatar-andrew.jpg"
            alt=""
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </span>

        <div>
          <h3
            style={{
              margin: 0,
              fontFamily: fonts.display,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "-0.01em",
              color: "#fff",
            }}
          >
            Andrew Scott
          </h3>
          <p style={{ margin: "2px 0 0", fontSize: 13, color: "#9a9a9a" }}>
            Web-designer, developer
          </p>
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <SocialIcon href="#" label="X / Twitter">
            <XIcon />
          </SocialIcon>
          <SocialIcon href="#" label="Instagram">
            <InstagramIcon />
          </SocialIcon>
          <SocialIcon href="#" label="Dribbble">
            <DribbbleIcon />
          </SocialIcon>
        </div>
      </div>

      <div style={divider} />

      {/* Big email block */}
      <div>
        <div
          style={{
            fontFamily: fonts.mono,
            fontSize: 12,
            color: "#9a9a9a",
            textTransform: "uppercase",
            letterSpacing: "0.14em",
            marginBottom: 10,
          }}
        >
          Contact me
        </div>
        <a
          href="mailto:hello@andrew.design"
          style={{
            display: "block",
            fontFamily: fonts.display,
            fontSize: "clamp(28px, 3.6vw, 44px)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: "#f8f8f8",
            lineHeight: 1.1,
            wordBreak: "break-word",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = colors.accent)}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#f8f8f8")}
        >
          hello@andrew.design
        </a>
      </div>

      <div style={divider} />

      {/* Tagline */}
      <p
        style={{
          margin: 0,
          fontSize: 17,
          lineHeight: 1.5,
          color: "#c7c7c7",
        }}
      >
        Hit me up if you’re looking for a{" "}
        <strong style={{ color: "#ffffff", fontWeight: 700 }}>
          fast, reliable web-designer
        </strong>{" "}
        who can bring your vision to life
      </p>

      <div style={divider} />

      {/* Book a call CTA */}
      <a
        href="mailto:hello@andrew.design?subject=Book%20a%20call"
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 14,
          width: "100%",
          padding: "14px 14px 14px 24px",
          borderRadius: 999,
          background: colors.accent,
          color: colors.ink,
          fontFamily: fonts.display,
          fontWeight: 700,
          fontSize: 17,
          letterSpacing: "-0.01em",
          boxShadow: `0 18px 40px -18px ${colors.accent}b3`,
          transition: "transform .3s ease, box-shadow .3s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-2px)";
          e.currentTarget.style.boxShadow = `0 22px 48px -18px ${colors.accent}`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = `0 18px 40px -18px ${colors.accent}b3`;
        }}
      >
        <span>Book a call</span>
        <span
          style={{
            width: 40,
            height: 40,
            borderRadius: 999,
            background: colors.ink,
            color: colors.accent,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ArrowRight size={14} />
        </span>
      </a>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      style={{
        width: 36,
        height: 36,
        borderRadius: 999,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        border: "1px solid rgba(255,255,255,0.14)",
        color: "#d9d9d9",
        transition: "background-color .25s ease, color .25s ease, transform .25s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = colors.accent;
        e.currentTarget.style.color = colors.ink;
        e.currentTarget.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "transparent";
        e.currentTarget.style.color = "#d9d9d9";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      {children}
    </a>
  );
}

function XIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18.244 2H21.5l-7.19 8.217L22.75 22h-6.756l-5.287-6.91L4.6 22H1.343l7.69-8.79L1.25 2h6.927l4.78 6.32L18.244 2Zm-1.184 18h1.87L7.02 3.89H5.02l12.04 16.11Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function DribbbleIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M8 2.8c4.5 4.8 7 10.2 8 18" />
      <path d="M21.5 9c-6 1.5-13 1.5-19 0" />
      <path d="M3.5 17c4-3 9.5-4.5 15-3.5" />
    </svg>
  );
}

function BackToTopIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 19V5M5 12l7-7 7 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const footerDotsStyle: CSSProperties = {
  position: "absolute",
  inset: 0,
  backgroundImage:
    "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.06) 1px, transparent 0)",
  backgroundSize: "22px 22px",
  maskImage:
    "radial-gradient(ellipse 70% 60% at 50% 40%, black 40%, transparent 85%)",
  WebkitMaskImage:
    "radial-gradient(ellipse 70% 60% at 50% 40%, black 40%, transparent 85%)",
  pointerEvents: "none",
};

const footerHaloStyle: CSSProperties = {
  position: "absolute",
  left: "50%",
  bottom: -240,
  transform: "translateX(-50%)",
  width: 720,
  height: 520,
  borderRadius: "50%",
  background: `radial-gradient(circle, ${colors.accent} 0%, transparent 60%)`,
  opacity: 0.32,
  filter: "blur(10px)",
  pointerEvents: "none",
};
