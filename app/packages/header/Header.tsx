import { useEffect, useState } from "react";
import { Button, ArrowRight } from "~/packages/shared/Button";
import { colors, CONTENT_MAX, fonts } from "~/packages/shared/theme";

const links = [
  { label: "Projects", href: "/projects" },
  { label: "About & Contact", href: "/#contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        paddingTop: 16,
        paddingBottom: 16,
        background: scrolled
          ? "rgba(248,248,248,0.85)"
          : "rgba(248,248,248,0)",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled
          ? `1px solid ${colors.line}`
          : "1px solid transparent",
        transition: "all .3s ease",
      }}
    >
      <nav
        style={{
          maxWidth: CONTENT_MAX,
          margin: "0 auto",
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          fontFamily: fonts.body,
        }}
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
          }}
        >
          <span
            style={{
              width: 28,
              height: 28,
              borderRadius: 8,
              background: colors.ink,
              color: colors.accent,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 16,
              fontWeight: 800,
            }}
          >
            W
          </span>
          Webstack
        </a>

        <ul
          className="ws-hide-mobile"
          style={{
            listStyle: "none",
            margin: 0,
            padding: 0,
            display: "flex",
            gap: 28,
            fontSize: 14,
            fontWeight: 500,
          }}
        >
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                style={{
                  color: colors.inkSoft,
                  transition: "color .25s ease",
                  position: "relative",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = colors.ink)}
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = colors.inkSoft)
                }
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div
          className="ws-hide-mobile"
          style={{ display: "flex", alignItems: "center", gap: 12 }}
        >
          <span style={{ fontSize: 13, color: colors.muted }}>Email:</span>
          <a
            href="mailto:hello@andrew.design"
            style={{
              fontSize: 13,
              fontWeight: 500,
              color: colors.ink,
              borderBottom: `1px solid ${colors.line}`,
            }}
          >
            hello@andrew.design
          </a>
          <Button size="sm" href="#contact" icon={<ArrowRight size={12} />}>
            Contact me
          </Button>
        </div>

        <div className="ws-only-mobile">
          <Button size="sm" href="#contact">Contact</Button>
        </div>
      </nav>
    </div>
  );
}
