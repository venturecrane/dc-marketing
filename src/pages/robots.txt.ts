import type { APIContext } from 'astro';

export function GET(context: APIContext) {
  const sitemapUrl = new URL('/sitemap-index.xml', context.site).href;
  return new Response(
    `User-agent: *
Allow: /
Sitemap: ${sitemapUrl}
`,
    { headers: { 'Content-Type': 'text/plain' } },
  );
}
