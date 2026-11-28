import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { existsSync } from "node:fs";
import { person } from "./src/data/portfolio.js";
import { projects } from "./src/data/projects.js";

export default defineConfig(({ mode }) => {
  const { VITE_SITE_URL } = loadEnv(mode, process.cwd(), "VITE_");
  const origin = VITE_SITE_URL ? new URL(VITE_SITE_URL).origin : "";
  const assets = [
    person.photo,
    ...projects.flatMap((project) =>
      (project.screenshots ?? []).flatMap(({ src, small }) =>
        small ? [src, small] : [src],
      ),
    ),
  ].filter((path) => existsSync("public" + path));
  return {
    define: { __AVAILABLE_ASSETS__: JSON.stringify(assets) },
    plugins: [
      react(),
      tailwind(),
      {
        name: "portfolio-metadata",
        transformIndexHtml() {
          const image = origin + "/images/social-preview.png";
          const meta = (attribute, key, content) => ({
            tag: "meta",
            attrs: { [attribute]: key, content },
          });
          return [
            meta("property", "og:image", image),
            meta("name", "twitter:image", image),
            meta("property", "og:image:type", "image/png"),
            meta("property", "og:image:width", "1200"),
            meta("property", "og:image:height", "630"),
            meta(
              "property",
              "og:image:alt",
              "Prasad Mhaskar, Java Full Stack Developer",
            ),
            meta(
              "name",
              "twitter:image:alt",
              "Prasad Mhaskar, Java Full Stack Developer",
            ),
            {
              tag: "script",
              attrs: { type: "application/ld+json" },
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Person",
                name: person.name,
                jobTitle: person.title,
                address: {
                  "@type": "PostalAddress",
                  addressLocality: "Mumbai",
                  addressCountry: "IN",
                },
                sameAs: [person.github, person.linkedin],
                ...(origin && { url: origin + "/" }),
              }),
            },
            ...(origin
              ? [
                  {
                    tag: "link",
                    attrs: { rel: "canonical", href: origin + "/" },
                  },
                  meta("property", "og:url", origin + "/"),
                ]
              : []),
          ];
        },
        generateBundle() {
          if (origin)
            this.emitFile({
              type: "asset",
              fileName: "sitemap.xml",
              source:
                '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' +
                origin +
                "/</loc></url></urlset>",
            });
          this.emitFile({
            type: "asset",
            fileName: "robots.txt",
            source:
              "User-agent: *\nAllow: /\n" +
              (origin ? "Sitemap: " + origin + "/sitemap.xml\n" : ""),
          });
        },
      },
    ],
  };
});
