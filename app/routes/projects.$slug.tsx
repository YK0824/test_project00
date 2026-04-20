import {
  json,
  type LoaderFunctionArgs,
  type MetaFunction,
} from "@remix-run/node";
import { Link, useLoaderData, isRouteErrorResponse, useRouteError } from "@remix-run/react";

import { Header } from "~/packages/header/Header";
import { Section } from "~/packages/shared/Section";
import { Button, ArrowRight } from "~/packages/shared/Button";
import { Footer } from "~/packages/contact/Contact";
import { getOtherProjects, getProjectBySlug } from "~/packages/projects/cms.server";
import { useRevealAll } from "~/packages/shared/useReveal";
import { colors, fonts, radii, CONTENT_MAX } from "~/packages/shared/theme";

export const meta: MetaFunction<typeof loader> = ({ data }) => {
  if (!data) return [{ title: "Project not found" }];
  return [
    { title: `${data.project.title} — ${data.project.client}` },
    { name: "description", content: data.project.summary },
  ];
};

export async function loader({ params }: LoaderFunctionArgs) {
  const slug = params.slug as string;
  const project = getProjectBySlug(slug);
  if (!project) {
    throw new Response("Not Found", { status: 404 });
  }
  const others = getOtherProjects(slug, 3).map((p) => ({
    slug: p.slug,
    title: p.title,
    client: p.client,
    date: p.date,
    kind: p.services,
    cover: p.thumb,
  }));
  return json({ project, others });
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    month: "numeric",
    day: "numeric",
    year: "2-digit",
  });
}

export default function ProjectDetail() {
  const { project, others } = useLoaderData<typeof loader>();
  useRevealAll(project.slug);

  return (
    <>
      <Header />

      {/* Breadcrumb / back */}
      <div
        style={{
          maxWidth: CONTENT_MAX,
          margin: "0 auto",
          padding: "24px 24px 0",
          fontSize: 13,
          color: colors.muted,
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <Link to="/projects" style={{ color: colors.muted }}>
          Projects
        </Link>
        <span>/</span>
        <span style={{ color: colors.ink, fontWeight: 500 }}>{project.client}</span>
      </div>

      {/* Hero */}
      <section style={{ paddingTop: 32, paddingBottom: 48 }}>
        <div
          style={{
            maxWidth: CONTENT_MAX,
            margin: "0 auto",
            padding: "0 24px",
          }}
        >
          <div
            style={{
              fontFamily: fonts.mono,
              fontSize: 12,
              letterSpacing: "0.1em",
              color: colors.muted,
              textTransform: "uppercase",
              marginBottom: 18,
              animation: "ws-fade-up .8s both",
            }}
          >
            {"{ " + project.title + " }"} · {formatDate(project.date)}
          </div>

          <h1
            style={{
              fontFamily: fonts.display,
              fontSize: "clamp(44px, 7.5vw, 112px)",
              lineHeight: 0.97,
              fontWeight: 800,
              letterSpacing: "-0.035em",
              margin: 0,
              animation: "ws-fade-up .9s .05s both",
            }}
          >
            {project.client}
          </h1>

          {/* Meta grid */}
          <div
            style={{
              marginTop: 40,
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 20,
              padding: "24px 0",
              borderTop: `1px solid ${colors.line}`,
              borderBottom: `1px solid ${colors.line}`,
              animation: "ws-fade-up 1s .15s both",
            }}
            className="detail-meta"
          >
            <Meta label="Services" value={project.services} />
            <Meta label="Category" value={project.category} />
            <Meta label="Client" value={project.client} />
            <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end" }}>
              {project.website && (
                <Button
                  href={project.website}
                  icon={<ArrowRight />}
                  size="md"
                >
                  Visit website
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Cover image */}
      <section style={{ paddingBottom: 80 }}>
        <div
          style={{
            maxWidth: CONTENT_MAX,
            margin: "0 auto",
            padding: "0 24px",
          }}
        >
          <div
            className="ws-reveal"
            style={{
              borderRadius: radii.xl,
              overflow: "hidden",
              background: "#e8e8e8",
              aspectRatio: "16 / 9",
              boxShadow: "0 40px 80px -40px rgba(17,17,17,0.35)",
            }}
          >
            <img
              src={project.cover}
              alt={project.client}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
        </div>
      </section>

      {/* Markdown body */}
      <section style={{ paddingBottom: 80 }}>
        <div
          style={{
            maxWidth: 820,
            margin: "0 auto",
            padding: "0 24px",
          }}
        >
          <article
            className="ws-reveal project-body"
            dangerouslySetInnerHTML={{ __html: project.html }}
          />
        </div>
      </section>

      {/* Gallery */}
      {project.gallery && project.gallery.length > 0 && (
        <section style={{ paddingBottom: 96 }}>
          <div
            style={{
              maxWidth: CONTENT_MAX,
              margin: "0 auto",
              padding: "0 24px",
              display: "grid",
              gridTemplateColumns: project.gallery.length > 1 ? "1fr 1fr" : "1fr",
              gap: 20,
            }}
            className="detail-gallery"
          >
            {project.gallery.map((src, i) => (
              <div
                key={i}
                className="ws-reveal"
                style={{
                  borderRadius: radii.lg,
                  overflow: "hidden",
                  aspectRatio: "4 / 3",
                  background: "#e8e8e8",
                }}
              >
                <img
                  src={src}
                  alt=""
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Related */}
      <Section
        label="Latest projects"
        title={<>Some of my other stuff</>}
        background={colors.surface}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 20,
          }}
          className="related-grid"
        >
          {others.map((p) => (
            <Link
              key={p.slug}
              to={`/projects/${p.slug}`}
              className="ws-reveal"
              style={{
                display: "block",
                background: colors.bg,
                border: `1px solid ${colors.line}`,
                borderRadius: radii.lg,
                overflow: "hidden",
                transition: "transform .5s cubic-bezier(0.22,1,0.36,1), box-shadow .5s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.boxShadow = "0 30px 70px -30px rgba(17,17,17,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div style={{ aspectRatio: "4 / 3", overflow: "hidden", background: "#e8e8e8" }}>
                <img src={p.cover} alt={p.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <div style={{ padding: "18px 20px 22px" }}>
                <div
                  style={{
                    fontFamily: fonts.mono,
                    fontSize: 12,
                    letterSpacing: "0.08em",
                    color: colors.muted,
                    marginBottom: 8,
                    textTransform: "uppercase",
                  }}
                >
                  {"{ " + p.title + " }"}
                </div>
                <h3 style={{ margin: 0, fontFamily: fonts.display, fontSize: 20, fontWeight: 700 }}>
                  {p.client}
                </h3>
                <p style={{ margin: "6px 0 0", fontSize: 13, color: colors.muted }}>
                  {p.kind}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Footer />

      {/* Markdown body typography */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .project-body {
              font-family: ${fonts.body};
              font-size: 18px;
              line-height: 1.65;
              color: ${colors.inkSoft};
            }
            .project-body h2 {
              font-family: ${fonts.display};
              font-size: clamp(28px, 3.2vw, 40px);
              font-weight: 700;
              letter-spacing: -0.02em;
              line-height: 1.1;
              margin: 56px 0 18px;
              color: ${colors.ink};
            }
            .project-body h3 {
              font-family: ${fonts.display};
              font-size: 22px;
              font-weight: 700;
              margin: 40px 0 12px;
              color: ${colors.ink};
            }
            .project-body p { margin: 0 0 20px; }
            .project-body a {
              color: ${colors.ink};
              border-bottom: 1px solid ${colors.accent};
              padding-bottom: 1px;
              transition: color .2s ease;
            }
            .project-body a:hover { color: ${colors.accentDeep}; }
            .project-body ul, .project-body ol {
              margin: 0 0 24px;
              padding-left: 0;
              list-style: none;
            }
            .project-body li {
              position: relative;
              padding-left: 22px;
              margin-bottom: 10px;
            }
            .project-body li::before {
              content: "";
              position: absolute;
              left: 0;
              top: 12px;
              width: 8px;
              height: 8px;
              border-radius: 999px;
              background: ${colors.accent};
            }
            .project-body strong { color: ${colors.ink}; font-weight: 600; }
            .project-body blockquote {
              margin: 32px 0;
              padding: 18px 22px;
              border-left: 3px solid ${colors.accent};
              background: ${colors.surface};
              border-radius: 12px;
              font-style: italic;
              color: ${colors.ink};
            }
            .project-body img {
              width: 100%;
              border-radius: 20px;
              margin: 32px 0;
            }
            .project-body code {
              background: ${colors.surface};
              border: 1px solid ${colors.line};
              padding: 2px 6px;
              border-radius: 6px;
              font-size: .9em;
            }

            @media (max-width: 760px) {
              .detail-meta { grid-template-columns: 1fr 1fr !important; }
              .detail-gallery { grid-template-columns: 1fr !important; }
              .related-grid { grid-template-columns: 1fr !important; }
            }
          `,
        }}
      />
    </>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div
        style={{
          fontSize: 12,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: colors.muted,
          marginBottom: 6,
        }}
      >
        {label}
      </div>
      <div style={{ fontSize: 15, fontWeight: 600, color: colors.ink }}>{value}</div>
    </div>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  return (
    <>
      <Header />
      <section style={{ padding: "120px 24px", textAlign: "center" }}>
        <p
          style={{
            fontFamily: fonts.mono,
            fontSize: 12,
            letterSpacing: "0.12em",
            color: colors.muted,
            textTransform: "uppercase",
            margin: 0,
          }}
        >
          {notFound ? "404" : "Error"}
        </p>
        <h1
          style={{
            fontFamily: fonts.display,
            fontSize: "clamp(40px, 6vw, 80px)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            margin: "14px 0 24px",
          }}
        >
          {notFound ? "Project not found" : "Something went wrong"}
        </h1>
        <Link
          to="/projects"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "14px 22px",
            borderRadius: 999,
            background: colors.ink,
            color: "#f3f3f3",
            fontWeight: 600,
          }}
        >
          Back to all projects
        </Link>
      </section>
      <Footer />
    </>
  );
}
