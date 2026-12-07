import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { viteSingleFile } from "vite-plugin-singlefile";

/**
 * Link-preview tags (LinkedIn, X, Slack, WhatsApp, Discord) need an absolute image URL.
 * The site's address comes from SITE_URL, or on Vercel from its production domain.
 */
function socialMeta(siteUrl: string, single: boolean): Plugin {
  return {
    name: "social-meta",
    transformIndexHtml(html) {
      const base = siteUrl.replace(/\/+$/, "");
      const image = `${base}/og.png`;
      const tags = [
        `<meta property="og:image" content="${image}" />`,
        `<meta property="og:image:width" content="1200" />`,
        `<meta property="og:image:height" content="630" />`,
        `<meta property="og:image:alt" content="Nihal Yadav — I build the tests frontier AI models fail." />`,
        `<meta name="twitter:card" content="summary_large_image" />`,
        `<meta name="twitter:image" content="${image}" />`,
        ...(base ? [`<meta property="og:url" content="${base}/" />`, `<link rel="canonical" href="${base}/" />`] : []),
        // Thumbnail for the hosted Claude preview, which serves og.png beside the page.
        ...(single ? [`<link rel="artifact-thumbnail" href="og.png" />`] : []),
      ].join("\n    ");
      return html.replace("<!--social-meta-->", tags);
    },
  };
}

// `npm run build`        -> normal multi-file build in dist/ (deploy this to Vercel / Netlify / GitHub Pages)
// `npm run build:single` -> one self-contained HTML file in dist-single/ (for previews and hosts that take one file)
export default defineConfig(({ mode }) => {
  const single = mode === "single";
  const env = loadEnv(mode, process.cwd(), "");
  const vercel = env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}` : "";
  const siteUrl = env.SITE_URL || vercel;
  return {
    plugins: [react(), tailwindcss(), socialMeta(siteUrl, single), ...(single ? [viteSingleFile()] : [])],
    define: { __SINGLE_FILE__: JSON.stringify(single) },
    build: single
      ? { outDir: "dist-single", copyPublicDir: false }
      : { outDir: "dist" },
  };
});
