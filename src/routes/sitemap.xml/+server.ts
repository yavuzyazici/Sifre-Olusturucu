import { CONTENT_UPDATED, SITE_URL } from '$lib/data/structuredData';
import type { RequestHandler } from './$types';

export const prerender = true;

/**
 * İndekslenebilir sayfalar. Google <priority> ve <changefreq> alanlarını
 * kullanmıyor; yalnızca doğru tutulan <lastmod> değerini dikkate alıyor.
 */
const pages: Array<{ path: string; lastmod: string }> = [
	{ path: '/', lastmod: CONTENT_UPDATED },
	{ path: '/hakkinda/', lastmod: CONTENT_UPDATED },
	{ path: '/gizlilik/', lastmod: CONTENT_UPDATED }
];

export const GET: RequestHandler = async () => {
	const urls = pages
		.map(
			(page) =>
				`\t<url>\n\t\t<loc>${SITE_URL}${page.path}</loc>\n\t\t<lastmod>${page.lastmod}</lastmod>\n\t</url>`
		)
		.join('\n');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

	return new Response(xml, {
		headers: { 'Content-Type': 'application/xml; charset=utf-8' }
	});
};
