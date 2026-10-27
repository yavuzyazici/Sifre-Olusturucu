import { faq } from './faq';

/**
 * Kanonik adres www'ludur: sunucu `sifreolusturucu.com` isteklerini
 * `www.sifreolusturucu.com` adresine 301 ile yönlendiriyor. Kanonik etiketi,
 * og:url ve site haritası yönlendirilen değil yönlendirilen hedefi
 * göstermelidir, yoksa her kanonik adres bir 301 üzerinden geçer.
 */
export const SITE_URL = 'https://www.sifreolusturucu.com';
/** Ana sayfanın kanonik adresi; site haritasıyla aynı biçimde (sonda `/`). */
export const PAGE_URL = `${SITE_URL}/`;
export const OG_IMAGE = `${SITE_URL}/resimler/sifre-olusturucu-og.png`;
export const OG_IMAGE_WIDTH = 2121;
export const OG_IMAGE_HEIGHT = 1114;
export const OG_IMAGE_ALT = 'Şifre Oluşturucu logosu';

export const GITHUB_URL = 'https://github.com/yavuzyazici/Sifre-Olusturucu';
export const GITHUB_PROFILE_URL = 'https://github.com/yavuzyazici';
export const GITHUB_ISSUES_URL = `${GITHUB_URL}/issues`;
export const AUTHOR_NAME = 'Yavuz Selim Yazıcı';
export const AUTHOR_TITLE = 'Yavuz Yazıcı';
export const AUTHOR_URL = 'https://www.yavuzyazici.com';

export const SITE_NAME = 'Şifre Oluşturucu';
export const PAGE_TITLE = 'Şifre Oluşturucu – Güçlü, Rastgele ve Güvenli Şifre Oluştur';
export const PAGE_DESCRIPTION =
	'Güçlü, rastgele şifre ve parola oluşturun. Şifreler tarayıcınızda kriptografik olarak üretilir, hiçbir sunucuya gönderilmez. Ücretsiz, kayıtsız, açık kaynak.';

/**
 * İçeriğin son gözden geçirildiği tarih (YYYY-AA-GG). Sayfadaki "Son
 * güncelleme" satırı, şemadaki dateModified ve site haritasındaki lastmod
 * buradan beslenir; içerik değiştiğinde elle güncelleyin.
 */
export const CONTENT_UPDATED = '2026-10-27';

const LANG = 'tr-TR';

/** Kararlı kimlikler: düğümler birbirine @id ile bağlanır. */
const ids = {
	website: `${PAGE_URL}#website`,
	webpage: `${PAGE_URL}#webpage`,
	app: `${PAGE_URL}#webapp`,
	organization: `${PAGE_URL}#organization`,
	image: `${PAGE_URL}#primaryimage`,
	faq: `${PAGE_URL}#faq`,
	sourceCode: `${PAGE_URL}#sourcecode`,
	person: `${AUTHOR_URL}/#person`
};

const website = {
	'@type': 'WebSite',
	'@id': ids.website,
	url: PAGE_URL,
	name: SITE_NAME,
	alternateName: 'sifreolusturucu.com',
	description: PAGE_DESCRIPTION,
	inLanguage: LANG,
	publisher: { '@id': ids.organization }
};

const webPage = {
	'@type': 'WebPage',
	'@id': ids.webpage,
	url: PAGE_URL,
	name: PAGE_TITLE,
	description: PAGE_DESCRIPTION,
	inLanguage: LANG,
	dateModified: CONTENT_UPDATED,
	isPartOf: { '@id': ids.website },
	about: { '@id': ids.app },
	mainEntity: { '@id': ids.app },
	primaryImageOfPage: { '@id': ids.image },
	image: { '@id': ids.image },
	author: { '@id': ids.person }
};

const primaryImage = {
	'@type': 'ImageObject',
	'@id': ids.image,
	url: OG_IMAGE,
	contentUrl: OG_IMAGE,
	width: OG_IMAGE_WIDTH,
	height: OG_IMAGE_HEIGHT,
	caption: OG_IMAGE_ALT,
	inLanguage: LANG
};

const webApplication = {
	'@type': 'WebApplication',
	'@id': ids.app,
	name: SITE_NAME,
	url: PAGE_URL,
	description:
		'Tarayıcıda çalışan ücretsiz şifre (parola) oluşturucu. Uzunluğu ve karakter türlerini seçin, güçlü ve rastgele şifrenizi tek tıkla kopyalayın; şifre hiçbir yere gönderilmez.',
	applicationCategory: 'SecurityApplication',
	operatingSystem: 'Any',
	browserRequirements: 'JavaScript gerektirir. Güncel bir web tarayıcısı ile çalışır.',
	inLanguage: LANG,
	isAccessibleForFree: true,
	featureList: [
		'1 ile 50 karakter arası şifre uzunluğu',
		'Büyük harf, küçük harf, rakam ve sembol seçimi',
		'Entropiye (bit) dayalı şifre gücü göstergesi',
		'Tek tıkla kopyalama',
		'Şifre tarayıcıda üretilir, sunucuya gönderilmez'
	],
	offers: {
		'@type': 'Offer',
		price: '0',
		priceCurrency: 'TRY'
	},
	image: { '@id': ids.image },
	author: { '@id': ids.person },
	publisher: { '@id': ids.organization },
	mainEntityOfPage: { '@id': ids.webpage }
};

const organization = {
	'@type': 'Organization',
	'@id': ids.organization,
	name: SITE_NAME,
	url: PAGE_URL,
	logo: {
		'@type': 'ImageObject',
		url: `${SITE_URL}/favicon.png`,
		contentUrl: `${SITE_URL}/favicon.png`,
		width: 512,
		height: 512,
		caption: 'Şifre Oluşturucu logosu'
	},
	founder: { '@id': ids.person },
	sameAs: [GITHUB_URL]
};

const person = {
	'@type': 'Person',
	'@id': ids.person,
	name: AUTHOR_NAME,
	alternateName: AUTHOR_TITLE,
	url: AUTHOR_URL,
	sameAs: [GITHUB_PROFILE_URL]
};

/**
 * Google, SSS zengin sonuçlarını 2026-05'te kaldırdı; işaretleme görünür
 * içerikle birebir eşleştiği için zararsız ve varlık anlamı için korunuyor.
 */
const faqPage = {
	'@type': 'FAQPage',
	'@id': ids.faq,
	isPartOf: { '@id': ids.webpage },
	inLanguage: LANG,
	mainEntity: faq.map((item) => ({
		'@type': 'Question',
		name: item.question,
		acceptedAnswer: {
			'@type': 'Answer',
			text: item.answer
		}
	}))
};

const sourceCode = {
	'@type': 'SoftwareSourceCode',
	'@id': ids.sourceCode,
	name: 'Şifre Oluşturucu kaynak kodu',
	codeRepository: GITHUB_URL,
	programmingLanguage: 'TypeScript',
	author: { '@id': ids.person },
	targetProduct: { '@id': ids.app }
};

function scriptTag(data: object): string {
	// `<` kaçışlanarak etiketin erken kapanması engellenir.
	return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}<\/script>`;
}

/**
 * Ana sayfanın schema.org verisini tek, bağlı bir `@graph` olarak
 * `<script type="application/ld+json">` etiketine basar. Svelte,
 * `<svelte:head>` içinde doğrudan script etiketi kabul etmediği için sonuç
 * {@html} ile basılır.
 */
export function structuredDataTags(): string {
	return scriptTag({
		'@context': 'https://schema.org',
		'@graph': [
			website,
			webPage,
			primaryImage,
			webApplication,
			organization,
			person,
			faqPage,
			sourceCode
		]
	});
}

/** Alt sayfalar için ana siteye bağlı WebPage işaretlemesi. */
export function subPageStructuredData(page: {
	url: string;
	title: string;
	description: string;
	type?: 'WebPage' | 'AboutPage';
}): string {
	return scriptTag({
		'@context': 'https://schema.org',
		'@type': page.type ?? 'WebPage',
		'@id': `${page.url}#webpage`,
		url: page.url,
		name: page.title,
		description: page.description,
		inLanguage: LANG,
		dateModified: CONTENT_UPDATED,
		isPartOf: { '@id': ids.website },
		author: { '@id': ids.person }
	});
}
