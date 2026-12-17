import { readdirSync, readFileSync, writeFileSync } from "node:fs"
import { join, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { parsePost, byNewest } from './src/data/frontmatter.ts'
import { services } from './src/data/services.ts'
import { site } from './src/data/site.ts'
import { PRIVACY_DESCRIPTION, PRIVACY_PATH, PRIVACY_TITLE, privacyPolicyHtml } from './src/data/privacy.ts'

// Escape the five XML predefined entities.
function xml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
}

/** Read and parse every published (non-draft) blog post from disk. */
function loadPosts() {
  const dir = fileURLToPath(new URL("./src/content/blog/", import.meta.url))
  return readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => parsePost(f.replace(/\.md$/, ""), readFileSync(join(dir, f), "utf8")))
    .filter((p) => !p.draft)
    .sort(byNewest)
}

/** Emit feed.xml, sitemap.xml and robots.txt into the build output. */
function seoFiles(): Plugin {
  return {
    name: "rsa-seo-files",
    apply: "build",
    generateBundle() {
      const posts = loadPosts()

      // --- RSS 2.0 feed ---
      const items = posts
        .map((p) => {
          const url = `${site.url}/insights/${p.slug}`
          const pubDate = p.date ? new Date(p.date).toUTCString() : ""
          return [
            "    <item>",
            `      <title>${xml(p.title)}</title>`,
            `      <link>${url}</link>`,
            `      <guid isPermaLink="true">${url}</guid>`,
            pubDate ? `      <pubDate>${pubDate}</pubDate>` : "",
            p.summary ? `      <description>${xml(p.summary)}</description>` : "",
            ...p.tags.map((t) => `      <category>${xml(t)}</category>`),
            "    </item>",
          ]
            .filter(Boolean)
            .join("\n")
        })
        .join("\n")
      const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xml(site.name)} — Insights</title>
    <link>${site.url}/insights</link>
    <description>Notes on audit, taxation and compliance from ${xml(site.name)}.</description>
    <language>en</language>
    <atom:link href="${site.url}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`
      this.emitFile({ type: "asset", fileName: "feed.xml", source: feed })

      // --- Sitemap ---
      const staticPaths = ["/", "/about", "/services", "/industries", "/careers", "/contact", "/insights", PRIVACY_PATH]
      const servicePaths = services.map((s) => `/${s.slug}`)
      const urls: string[] = [...staticPaths, ...servicePaths].map(
        (path) => `  <url>\n    <loc>${site.url}${path === "/" ? "/" : path}</loc>\n  </url>`,
      )
      for (const p of posts) {
        const lastmod = p.updated || p.date
        urls.push(
          `  <url>\n    <loc>${site.url}/insights/${p.slug}</loc>${
            lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ""
          }\n  </url>`,
        )
      }
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`
      this.emitFile({ type: "asset", fileName: "sitemap.xml", source: sitemap })

      // --- robots.txt ---
      const robots = `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`
      this.emitFile({ type: "asset", fileName: "robots.txt", source: robots })
    },
  }
}

/**
 * Writes privacy-policy.html: the built index.html with the full policy already
 * in it and its own title, description and canonical address.
 *
 * GitHub Pages answers a path it has no file for with 404.html and a 404
 * status, so without this file /privacy-policy would reach the app with a 404
 * and an empty page until the script ran. Meta's app review fetches the policy
 * address and needs a 200 with the policy in the HTML. GitHub Pages (and
 * Netlify) serve privacy-policy.html at /privacy-policy, so the address works
 * with no trailing slash. In a browser the app then takes over the page as usual.
 */
function privacyPage(): Plugin {
  let outDir = "dist"
  return {
    name: "rsa-privacy-page",
    apply: "build",
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const shell = readFileSync(join(outDir, "index.html"), "utf8")
      const fullTitle = `${PRIVACY_TITLE} | ${site.name}`
      const url = `${site.url}${PRIVACY_PATH}`
      const attr = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;")
      const replaceOnce = (html: string, re: RegExp, to: string) => {
        if (!re.test(html)) throw new Error(`privacy-policy.html: index.html has no match for ${re}`)
        // A function, so a "$" in the text is never read as a replacement pattern.
        return html.replace(re, () => to)
      }
      let html = shell
      html = replaceOnce(html, /<title>[\s\S]*?<\/title>/, `<title>${xml(fullTitle)}</title>`)
      html = replaceOnce(html, /<meta\s+name="description"\s+content="[^"]*"\s*\/>/, `<meta name="description" content="${attr(PRIVACY_DESCRIPTION)}" />`)
      html = replaceOnce(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`)
      html = replaceOnce(html, /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/, `<meta property="og:title" content="${attr(fullTitle)}" />`)
      html = replaceOnce(html, /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/, `<meta property="og:description" content="${attr(PRIVACY_DESCRIPTION)}" />`)
      html = replaceOnce(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`)
      html = replaceOnce(html, /<div id="root"><\/div>/, `<div id="root">${privacyPolicyHtml()}</div>`)
      writeFileSync(join(outDir, "privacy-policy.html"), html)
    },
  }
}

// https://vite.dev/config/
// The base path defaults to "/"; CI overrides it with --base for GitHub Pages.
export default defineConfig({
  plugins: [react(), tailwindcss(), seoFiles(), privacyPage()],
})
