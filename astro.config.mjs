import { writeFile } from "node:fs/promises";
import { defineConfig } from "astro/config";

const site = "https://aschomes.co.nz";

const xmlEscape = (value) => value.replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;"
})[char]);

export default defineConfig({
  site,
  output: "static",
  compressHTML: true,
  integrations: [{
    name: "asc-homes-sitemap",
    hooks: {
      "astro:build:done": async ({ pages, dir }) => {
        const urls = new Set();
        for (const { pathname } of pages) {
          const path = "/" + pathname.replace(/^\/+|\/+$/g, "");
          if (/^\/(?:404|500)(?:\.html)?$/.test(path) || /\.[^/]+$/.test(path)) continue;
          const url = new URL(site);
          url.pathname = path === "/" ? "/" : path + "/";
          urls.add(url.href);
        }
        const entries = [...urls].sort().map((url) => "  <url><loc>" + xmlEscape(url) + "</loc></url>");
        const xml = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...entries, '</urlset>', ''].join("\n");
        await writeFile(new URL("sitemap.xml", dir), xml, "utf8");
      }
    }
  }]
});
