import { json, type LoaderFunctionArgs, type MetaFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";

import { Header } from "~/packages/header/Header";
import { Section } from "~/packages/shared/Section";
import { ProjectListCard } from "~/packages/projects/ProjectListCard";
import { Footer } from "~/packages/contact/Contact";
import { getAllProjects } from "~/packages/projects/cms.server";
import { useRevealAll } from "~/packages/shared/useReveal";
import { colors, fonts } from "~/packages/shared/theme";

export const meta: MetaFunction = () => [
  { title: "Selected work — Andrew Scott" },
  {
    name: "description",
    content: "A selection of recent web, portfolio and product work.",
  },
];

export async function loader(_args: LoaderFunctionArgs) {
  const projects = getAllProjects().map((p) => ({
    slug: p.slug,
    title: p.title,
    client: p.client,
    date: p.date,
    kind: p.services,
    summary: p.summary,
    cover: p.cover,
  }));
  return json({ projects });
}

export default function ProjectsIndex() {
  const { projects } = useLoaderData<typeof loader>();
  useRevealAll();

  return (
    <>
      <Header />

      <section
        style={{
          position: "relative",
          overflow: "hidden",
          paddingTop: 72,
          paddingBottom: 48,
        }}
      >
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(17,17,17,0.08) 1px, transparent 0)",
            backgroundSize: "24px 24px",
            maskImage:
              "radial-gradient(ellipse 60% 70% at 50% 30%, black 45%, transparent 85%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 60% 70% at 50% 30%, black 45%, transparent 85%)",
          }}
        />
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "0 24px",
            position: "relative",
            zIndex: 1,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 12px",
              borderRadius: 999,
              border: `1px solid ${colors.line}`,
              background: colors.surface,
              fontSize: 12,
              fontWeight: 500,
              color: colors.inkSoft,
              marginBottom: 24,
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: 999,
                background: colors.accent,
                animation: "ws-pulse 1.8s ease-in-out infinite",
              }}
            />
            My recent projects
          </div>

          <h1
            style={{
              fontFamily: fonts.display,
              fontSize: "clamp(52px, 9vw, 144px)",
              lineHeight: 0.95,
              fontWeight: 800,
              letterSpacing: "-0.035em",
              margin: 0,
              animation: "ws-fade-up 0.9s both",
            }}
          >
            Selected{" "}
            <span
              style={{
                background: `linear-gradient(120deg, ${colors.ink}, ${colors.inkSoft} 60%, ${colors.accent})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              work
            </span>
          </h1>

          <p
            style={{
              marginTop: 24,
              maxWidth: 620,
              fontSize: 17,
              lineHeight: 1.55,
              color: colors.inkSoft,
              animation: "ws-fade-up 1s .3s both",
            }}
          >
            A collection of recent engagements — portfolios, commerce and
            product work. Click a project to read the full case study.
          </p>
        </div>
      </section>

      <Section padTop={false}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: 28,
          }}
        >
          {projects.map((p, i) => (
            <ProjectListCard key={p.slug} p={p} index={i} />
          ))}
        </div>
      </Section>

      <Footer />
    </>
  );
}
