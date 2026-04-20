import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "@remix-run/react";
import type { LinksFunction } from "@remix-run/node";
import { Analytics } from "@vercel/analytics/remix";
import { colors, fonts } from "~/packages/shared/theme";

export const links: LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&family=Inter:wght@400;500;600;700;900&display=swap",
  },
  { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <title>Andrew Scott — Web Designer & Developer</title>
        <meta
          name="description"
          content="Turning your ideas into pixel-perfect realities. Web design and development portfolio."
        />
        <Meta />
        <Links />
        <style
          dangerouslySetInnerHTML={{
            __html: `
              *, *::before, *::after { box-sizing: border-box; }
              html, body { margin: 0; padding: 0; }
              body {
                font-family: ${fonts.body};
                background: ${colors.bg};
                color: ${colors.ink};
                -webkit-font-smoothing: antialiased;
                text-rendering: optimizeLegibility;
              }
              a { color: inherit; text-decoration: none; }
              button { font: inherit; cursor: pointer; border: none; background: none; }
              img { display: block; max-width: 100%; }
              ::selection { background: ${colors.accent}; color: ${colors.ink}; }

              @keyframes ws-fade-up {
                from { opacity: 0; transform: translateY(24px); }
                to   { opacity: 1; transform: translateY(0); }
              }
              @keyframes ws-marquee {
                from { transform: translateX(0); }
                to   { transform: translateX(-50%); }
              }
              @keyframes ws-marquee-reverse {
                from { transform: translateX(-50%); }
                to   { transform: translateX(0); }
              }
              @keyframes ws-pulse {
                0%, 100% { opacity: .55; }
                50% { opacity: 1; }
              }

              .ws-reveal {
                opacity: 0;
                transform: translateY(32px);
                transition: opacity .9s cubic-bezier(0.22,1,0.36,1),
                            transform .9s cubic-bezier(0.22,1,0.36,1);
                will-change: opacity, transform;
              }
              .ws-reveal.is-in {
                opacity: 1;
                transform: translateY(0);
              }

              /* Mobile tweaks */
              @media (max-width: 810px) {
                .ws-hide-mobile { display: none !important; }
              }
              @media (min-width: 811px) {
                .ws-only-mobile { display: none !important; }
              }
            `,
          }}
        />
      </head>
      <body>
        <main style={{ minHeight: "100vh" }}>{children}</main>
        <ScrollRestoration />
        <Scripts />
        <Analytics />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}
