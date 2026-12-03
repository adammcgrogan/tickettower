import { SITE_URL } from '$lib/brand';
import { guides } from '$lib/help';
import { pages } from '$lib/pages';

export const prerender = true;

// The public pages, for search engines. Dashboard pages need a login and
// aren't listed.
export function GET() {
	const paths = ['/', '/help', ...guides.map((g) => `/help/${g.slug}`), '/privacy', '/terms', ...pages.map((p) => `/learn/${p.slug}`)];
	const urls = paths.map((p) => `\t<url><loc>${SITE_URL}${p === '/' ? '' : p}</loc></url>`).join('\n');
	const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
	return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
