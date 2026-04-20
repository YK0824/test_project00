import { useState } from "react";
import { Link } from "@remix-run/react";
import { ArrowRight, Button } from "~/packages/shared/Button";
import { Section } from "~/packages/shared/Section";
import { useReveal } from "~/packages/shared/useReveal";
import { colors, easings, fonts, radii } from "~/packages/shared/theme";

interface Project {
  title: string;
  date: string;
  client: string;
  kind: string;
  src: string;
  slug: string;
  aspect?: string;
}

// Layout mirrors webstacked.framer.website:
//   row 1 — two large cards (each span 3 of a 6-col grid)
//   row 2 — two cards + accent "View all projects" CTA (each span 2)
const projects: Project[] = [
  {
    title: "Pottery artist portfolio",
    date: "5/31/24",
    client: "SilverLynx Technologies",
    kind: "Web design & Web development",
    src: "/images/project-1.jpg",
    slug: "silverlynx-technologies",
    aspect: "16 / 10",
  },
  {
    title: "Artist Portfolio",
    date: "8/8/24",
    client: "Evergreen Solutions",
    kind: "Web design & Web development",
    src: "/images/project-2.jpg",
    slug: "evergreen-solutions",
    aspect: "16 / 10",
  },
  {
    title: "Mobile app",
    date: "6/20/24",
    client: "EchoStream Entertainment",
    kind: "UI/UX design",
    src: "/images/project-3.jpg",
    slug: "echostream-entertainment",
    aspect: "4 / 3",
  },
  {
    title: "Boutique E-commerce Store",
    date: "7/13/24",
    client: "PulseTech Innovations",
    kind: "Web design & Web development",
    src: "/images/project-4.jpg",
    slug: "pulsetech-innovations",
    aspect: "4 / 3",
  },
];

export function Projects() {
  return (
    <Section
      id="projects"
      label="{01} — Featured projects"
      title={
        <>
          I blend creativity
          <br />
          with technical expertise
        </>
      }
      aside={
        <Button variant="outline" href="/projects" icon={<ArrowRight />}>
          Become a client
        </Button>
      }
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(6, 1fr)",
          gap: 20,
        }}
        className="projects-grid"
      >
        {/* Row 1 — two featured cards */}
        <ProjectCard project={projects[0]} index={0} span={3} />
        <ProjectCard project={projects[1]} index={1} span={3} />

        {/* Row 2 — two cards + accent CTA */}
        <ProjectCard project={projects[2]} index={2} span={2} />
        <ProjectCard project={projects[3]} index={3} span={2} />
        <ViewAllCard span={2} index={4} />
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
            @media (max-width: 900px) {
              .projects-grid { grid-template-columns: 1fr !important; }
              .proj-span { grid-column: span 1 !important; }
            }
          `,
        }}
      />
    </Section>
  );
}

function ProjectCard({
  project,
  index,
  span,
}: {
  project: Project;
  index: number;
  span: number;
}) {
  const [hover, setHover] = useState(false);
  const reveal = useReveal<HTMLAnchorElement>();

  return (
    <Link
      ref={reveal}
      to={`/projects/${project.slug}`}
      className="ws-reveal proj-span"
      style={{
        gridColumn: `span ${span}`,
        display: "block",
        position: "relative",
        borderRadius: radii.lg,
        overflow: "hidden",
        background: colors.surface,
        border: `1px solid ${colors.line}`,
        transition: `transform .5s ${easings.standard}, box-shadow .5s ease`,
        transform: hover ? "translateY(-6px)" : "translateY(0)",
        boxShadow: hover
          ? "0 30px 70px -30px rgba(17,17,17,0.35)"
          : "0 10px 30px -22px rgba(17,17,17,0.2)",
        transitionDelay: `${index * 60}ms`,
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div
        style={{
          position: "relative",
          aspectRatio: project.aspect ?? "4 / 3",
          overflow: "hidden",
          background: "#e8e8e8",
        }}
      >
        <img
          src={project.src}
          alt={project.title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: hover ? "scale(1.06)" : "scale(1.0)",
            transition: `transform .8s ${easings.standard}`,
          }}
        />

        <div
          style={{
            position: "absolute",
            top: 16,
            left: 16,
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "6px 10px",
            borderRadius: 999,
            background: "rgba(17,17,17,0.78)",
            color: "#fff",
            fontSize: 12,
            fontWeight: 500,
            backdropFilter: "blur(6px)",
          }}
        >
          {project.date}
        </div>

        <div
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            width: 40,
            height: 40,
            borderRadius: 999,
            background: hover ? colors.accent : "rgba(255,255,255,0.9)",
            color: colors.ink,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: hover ? "rotate(-45deg) scale(1.05)" : "rotate(0) scale(1)",
            transition: `transform .45s ${easings.standard}, background-color .35s ease`,
          }}
        >
          <ArrowRight />
        </div>
      </div>

      <div style={{ padding: "20px 22px 22px" }}>
        <div
          style={{
            fontFamily: fonts.mono,
            fontSize: 12,
            letterSpacing: "0.08em",
            color: colors.muted,
            marginBottom: 10,
            textTransform: "uppercase",
          }}
        >
          {"{ " + project.title + " }"}
        </div>
        <h3
          style={{
            margin: 0,
            fontFamily: fonts.display,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "-0.01em",
          }}
        >
          {project.client}
        </h3>
        <p style={{ margin: "8px 0 0", fontSize: 14, color: colors.muted }}>
          {project.kind}
        </p>
      </div>
    </Link>
  );
}

// Accent "View all projects" block sitting at the tail of row 2,
// matching the reference layout exactly.
function ViewAllCard({ span, index }: { span: number; index: number }) {
  const [hover, setHover] = useState(false);
  const reveal = useReveal<HTMLAnchorElement>();

  return (
    <Link
      ref={reveal}
      to="/projects"
      className="ws-reveal proj-span"
      style={{
        gridColumn: `span ${span}`,
        position: "relative",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        borderRadius: radii.lg,
        overflow: "hidden",
        background: colors.accent,
        color: colors.ink,
        border: `1px solid ${colors.accentDeep}`,
        padding: "28px 28px 26px",
        minHeight: 260,
        transition: `transform .5s ${easings.standard}, box-shadow .5s ease`,
        transform: hover ? "translateY(-6px)" : "translateY(0)",
        boxShadow: hover
          ? "0 30px 70px -30px rgba(115,224,29,0.45)"
          : "0 14px 40px -22px rgba(115,224,29,0.35)",
        transitionDelay: `${index * 60}ms`,
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {/* Decorative dotted accent */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(17,17,17,0.14) 1px, transparent 0)",
          backgroundSize: "18px 18px",
          maskImage:
            "radial-gradient(ellipse 120% 90% at 100% 0%, black 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 120% 90% at 100% 0%, black 30%, transparent 75%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          fontFamily: fonts.mono,
          fontSize: 12,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          opacity: 0.75,
          position: "relative",
        }}
      >
        {"{ archive }"}
      </div>

      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 20,
          marginTop: 32,
        }}
      >
        <span
          style={{
            fontFamily: fonts.display,
            fontSize: "clamp(24px, 2.2vw, 32px)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            lineHeight: 1.05,
          }}
        >
          View all
          <br />
          projects
        </span>

        <span
          aria-hidden
          style={{
            flexShrink: 0,
            width: 52,
            height: 52,
            borderRadius: 999,
            background: colors.ink,
            color: colors.accent,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            transform: hover
              ? "rotate(-45deg) scale(1.06)"
              : "rotate(0deg) scale(1)",
            transition: `transform .45s ${easings.standard}`,
          }}
        >
          <ArrowRight />
        </span>
      </div>
    </Link>
  );
}
