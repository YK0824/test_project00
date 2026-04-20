import type { MetaFunction } from "@remix-run/node";

import { Header } from "~/packages/header/Header";
import { Hero } from "~/packages/hero/Hero";
import { Projects } from "~/packages/projects/Projects";
import { Skills } from "~/packages/skills/Skills";
import { Process } from "~/packages/process/Process";
import { Testimonials } from "~/packages/testimonials/Testimonials";
import { Faq } from "~/packages/faq/Faq";
import { Contact, Footer } from "~/packages/contact/Contact";
import { useRevealAll } from "~/packages/shared/useReveal";

export const meta: MetaFunction = () => [
  { title: "Andrew Scott — Web Designer & Developer" },
  {
    name: "description",
    content:
      "Turning your ideas into pixel-perfect realities — Remix clone of webstacked.framer.website",
  },
];

export default function Index() {
  useRevealAll();

  return (
    <>
      <Header />
      <Hero />
      <Projects />
      <Skills />
      <Process />
      <Testimonials />
      <Faq />
      <Contact />
      <Footer />
    </>
  );
}
