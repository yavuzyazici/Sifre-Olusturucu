# Schema / Yapılandırılmış Veri Bulguları

- Hedef: https://www.sifreolusturucu.com/ (canlı HTML `raw/render.json` + kaynak `src/lib/data/structuredData.ts`)
- Tarih: 2026-10-27 · Kural seti: Claude SEO v2.5.0 (schema-types.md, 2026-09-23)
- **Schema skoru: 66 / 100**

## Özet

Sayfada 4 ayrı JSON-LD bloğu var (SoftwareApplication, WebPage, Organization, FAQPage). Hepsi geçerli JSON, `@context` doğru (`https://schema.org`), sunucu tarafında üretiliyor (ham HTML'de mevcut, JS gerektirmiyor), kullanımdan kalkmış tür yok. Asıl sorunlar: (1) `applicationCategory: 'Utility'` Google'ın desteklediği değerlerden biri değil, (2) bloklar birbirine bağlı değil (`@id` / `@graph` yok), aynı "Şifre Oluşturucu" varlığı üç ayrı yerde yarım yamalak tanımlanmış, (3) `WebSite` düğümü yok, (4) WebPage düğümünde `url`, `inLanguage`, `isPartOf`, `primaryImageOfPage` eksik ve açıklaması `<meta description>` ile uyuşmuyor.

## Tespit sonuçları (canlı sayfa)

| # | Blok (render.json `structured_data`) | Türler | Geçerli JSON | Durum |
|---|---|---|---|---|
| 1 | 211 bayt | SoftwareApplication + Offer | Evet | Uyarı: geçersiz `applicationCategory`, USD, `description`/`url` yok |
| 2 | 377 bayt | WebPage + Person (author) + Organization (publisher) | Evet | Uyarı: `url`/`inLanguage`/`isPartOf` yok; publisher ince ve bağlantısız |
| 3 | 277 bayt | Organization | Evet | Uyarı: `sameAs` içinde yazarın kişisel sitesi; geniş (374x48) SVG logo |
| 4 | 5155 bayt | FAQPage + 16 Question + Answer | Evet | Bilgi: Google FAQ zengin sonucu 2026-05-07'de kaldırıldı |

- Microdata / RDFa: yok (`itemscope`, `typeof=` sayısı 0). Yalnızca JSON-LD, ki bu doğru tercih.
- Sunucu tarafı: `render.json` içinde `mode_used: raw`, `is_spa: false`; 4 blok ham HTML'de var.
- Toplam JSON-LD: ~6 KB. Sorun yok.
- Rich Results Test / Schema Validator çevrimiçi çalıştırılmadı (etkileşimli araç); doğrulama kurallar + elle inceleme ile yapıldı. Önerilen grafiği yayına almadan önce https://validator.schema.org ve Rich Results Test ile deneyin.

## Neler iyi

- JSON-LD tercih edilmiş, `@context` `https://schema.org` (https), tüm URL'ler mutlak.
- JSON-LD sunucuda önceden üretiliyor (SvelteKit prerender); Googlebot'un JS çalıştırmasına bağımlı değil.
- `<` karakteri `\u003c` ile kaçışlanıyor (`structuredData.ts:83`), script erken kapanma riski yok.
- FAQPage, sayfadaki görünür akordiyonla aynı kaynaktan (`src/lib/data/faq.ts`) üretiliyor; yani yapılandırılmış veri ile görünür içerik birebir aynı (içerik eşliği tamam).
- Yer tutucu (`[Business Name]` vb.) yok; sahte `aggregateRating` / `Review` yok (doğru, uydurulmamış).
- Kullanımdan kalkmış tür yok (HowTo, SpecialAnnouncement, vb. kullanılmamış).

## Bulgular

### S1 · Medium · `applicationCategory: 'Utility'` geçersiz değer
- Kanıt: canlı blok 1 `"applicationCategory":"Utility"`. Google'ın SoftwareApplication belgesinde desteklenen değerler: GameApplication, SocialNetworkingApplication, TravelApplication, ShoppingApplication, SportsApplication, LifestyleApplication, BusinessApplication, DesignApplication, DeveloperApplication, DriverApplication, EducationalApplication, HealthApplication, FinanceApplication, SecurityApplication, BrowserApplication, CommunicationApplication, DesktopEnhancementApplication, EntertainmentApplication, MultimediaApplication, HomeApplication, UtilitiesApplication, ReferenceApplication. "Utility" listede yok ("UtilitiesApplication" var).
- Öneri: `SecurityApplication` (parola üretici için en uygunu) ya da `UtilitiesApplication`. Ayrıca tür olarak tarayıcıda çalışan araç için `WebApplication` kullanın.
- Dosya: `src/lib/data/structuredData.ts:26` (ve `:22-32` bloğu)

### S2 · Medium · Bloklar birbirine bağlı değil: `@id` / `@graph` yok, aynı varlık üç kez ince ince tanımlı
- Kanıt: SoftwareApplication, WebPage.publisher (`{"@type":"Organization","name":"Şifre Oluşturucu"}`) ve ayrı Organization bloğu aynı markayı tanımlıyor ama hiçbirinin `@id`'si yok; publisher düğümü ne `url` ne `logo` taşıyor ve Organization bloğuna bağlanmıyor. Arama motoru bunları üç ayrı varlık olarak görebilir.
- Öneri: Tek bir `@graph` içinde kararlı `@id`'lerle bağlı düğümler (aşağıdaki "Önerilen JSON-LD" bölümü).
- Dosya: `src/lib/data/structuredData.ts:34-58` (webPage, organization) ve `:79-86` (`structuredDataTags`)

### S3 · Medium · `WebSite` düğümü yok
- Kanıt: canlı bloklarda `WebSite` türü yok. Ana sayfada `WebSite` işaretlemesi (`name`, `alternateName`, `url`) Google'ın "site adı" tespiti için kullandığı sinyallerden biri; marka adı ("Şifre Oluşturucu") ile alan adı (sifreolusturucu.com) arasında bağ kurar.
- Öneri: `WebSite` düğümü ekleyin (`SearchAction` eklemeyin; sitede arama yok, Google sitelinks search box de kaldırıldı).
- Dosya: `src/lib/data/structuredData.ts` (yeni düğüm)

### S4 · Low · WebPage düğümü eksik ve sayfa meta verisiyle uyumsuz
- Kanıt: WebPage `description` = "Rastgele Şifre Oluşturucu, çevrimiçi hesaplarınızı güvende tutmak için güçlü ve güvenli şifreler oluşturun." ama `<meta name="description">` / `og:description` = "Şifre Oluşturucu uygulamamızı kullanarak en güçlü şifre oluşturun! ..." ; `name` = "Şifre Oluşturucu" ama `<title>` = "Şifre Oluşturucu, Güvenli ve Güvenilir Parola Oluştur". `url`, `inLanguage`, `isPartOf`, `primaryImageOfPage` yok.
- Öneri: `name: PAGE_TITLE`, `description: PAGE_DESCRIPTION` (aynı sabitler zaten tanımlı), `url`, `inLanguage: 'tr-TR'`, `isPartOf` → WebSite, `about`/`mainEntity` → uygulama, `primaryImageOfPage` → OG görseli.
- Dosya: `src/lib/data/structuredData.ts:34-49`

### S5 · Low · Offer para birimi USD, fiyat `'0.00'`
- Kanıt: `priceCurrency: 'USD'`, `price: '0.00'` (`structuredData.ts:29-30`). Türkçe, Türkiye odaklı ücretsiz araç için `TRY` daha tutarlı; Google belgesi ücretsiz uygulamalarda `price` değerinin `0` olmasını ister.
- Öneri: `price: '0'`, `priceCurrency: 'TRY'`.
- Dosya: `src/lib/data/structuredData.ts:27-31`

### S6 · Low · SoftwareApplication tanımı zayıf (eksik özellikler)
- Kanıt: yalnızca `name`, `operatingSystem`, `applicationCategory`, `offers` var. `description`, `url`, `inLanguage`, `isAccessibleForFree`, `featureList`, `browserRequirements`, `author`/`publisher` yok.
- Öneri: `WebApplication` olarak zenginleştirin (aşağıda). Yalnızca sayfada doğrulanabilen bilgiler eklenmiştir (uzunluk 1-50, 4 karakter grubu, kopyalama, güç göstergesi, tarayıcıda üretim).
- Dosya: `src/lib/data/structuredData.ts:21-32`

### S7 · Low · Organization.sameAs içinde yazarın kişisel sitesi (varlık karışması)
- Kanıt: `sameAs: [GITHUB_URL, AUTHOR_URL]` (`structuredData.ts:57`). `sameAs` bir varlığın kendi profillerini gösterir; yavuzyazici.com kişinin sitesidir, "Şifre Oluşturucu" markasının profili değil.
- Öneri: `AUTHOR_URL` değerini Person düğümüne (`url`) taşıyın; Organization `sameAs` içinde yalnızca GitHub deposu kalsın.
- Dosya: `src/lib/data/structuredData.ts:57`

### S8 · Low · Logo: geniş yazı-logo SVG
- Kanıt: `logo: .../sifre-olusturucu.svg` (374x48, oran ~7.8:1). Google logo yönergeleri en az 112x112 px, taranabilir ve desteklenen biçim ister; SVG desteklenir ama çok geniş bir yazı-logo bilgi paneli / sonuç kullanımlarında kırpılma riski taşır.
- Öneri: Kare 512x512 `favicon.png` (marka işareti) `ImageObject` olarak logo yapılsın (aşağıdaki öneride var). Yazı-logo SVG'ye ihtiyaç varsa ikinci `image` olarak eklenebilir.
- Dosya: `src/lib/data/structuredData.ts:56`

### S9 · Low · Yazar (Person) birinci sınıf bir düğüm değil
- Kanıt: Person yalnızca WebPage içinde `name` + `url` ile satır içi; `@id`, `sameAs` yok. GitHub profili (depo sahibi) ve kişisel site ile kimlik doğrulanabilir.
- Öneri: Ayrı Person düğümü (`@id`, `name`, `alternateName`, `url`, `sameAs`), WebPage / WebApplication / Organization.founder buradan referans versin. Doğruladığınız başka profil URL'leri (LinkedIn vb.) varsa `sameAs`'e ekleyin; uydurma profil eklemeyin.
- Dosya: `src/lib/data/structuredData.ts:38-44`

### S10 · Low · Kanonik URL biçimi tutarsız (`/` olan ve olmayan)
- Kanıt: `<link rel="canonical" href="https://www.sifreolusturucu.com"/>` (eğik çizgisiz) ve `og:url` eğik çizgisiz; `sitemap.xml` ise `https://www.sifreolusturucu.com/` üretiyor. Kök için eşdeğer olsa da işaretlemede tek biçim kullanın. JSON-LD `url` alanlarında `PAGE_URL = ${SITE_URL}/` önerilir.
- Dosya: `src/routes/+page.svelte:25,31`, `src/lib/data/structuredData.ts` (yeni `PAGE_URL` sabiti). Teknik SEO bulgularıyla birlikte ele alın.

### S11 · Info · SoftwareApplication zengin sonucu beklenmemeli
- Kanıt: Google'ın SoftwareApplication belgesinde `name`, `offers.price` ve `aggregateRating` ya da `review` (biri) zorunlu. Sayfada gerçek kullanıcı puanı/yorumu yok.
- Öneri: Gerçek, doğrulanabilir bir puanlama kaynağı yoksa `aggregateRating`/`review` eklemeyin (sahte yorum yönergelerine aykırı). Markup yine de varlık anlamı için faydalı; SERP özelliği vaat etmeyin.

### S12 · Info · FAQPage (16 soru) mevcut ve geçerli
- Google, FAQ zengin sonuçlarını 2026-05-07'de tüm siteler için kaldırdı; bu işaretlemenin Google SERP'inde görsel faydası yok, yapay zekâ/GEO tarafındaki faydası doğrulanmış değil.
- Öneri: Silinmesine gerek yok (görünür içerikle birebir eşleşiyor, `faq.ts` tek kaynak). Yeni FAQ eklemeyi SERP kazancı beklentisiyle yapmayın. Aşağıdaki grafikte olduğu gibi aynen taşıyın.
- Dosya: `src/lib/data/structuredData.ts:60-71`

### S13 · Info · Uygun olmayan / önerilmeyen türler
- BreadcrumbList: tek sayfalık sitede gereksiz. HowTo: zengin sonucu 2023'te kaldırıldı, önerilmez. Review/AggregateRating: gerçek veri yok. SearchAction: sitede arama yok. Bu türleri eklemeyin.

### S14 · Info (isteğe bağlı) · Açık kaynak depo için SoftwareSourceCode
- Site açık kaynak (GitHub deposu footer'da bağlı). `SoftwareSourceCode` düğümü varlık ilişkisini güçlendirir, SERP özelliği yoktur. Lisans bilgisini yalnızca depodaki LICENSE dosyasıyla doğruladıktan sonra ekleyin (`package.json` "ISC" diyor, README'de lisans geçmiyor; bu yüzden aşağıdaki örnekte `license` bilerek yok).

## Önerilen JSON-LD (`src/lib/data/structuredData.ts` içinde 21-86. satırların yerine)

`SITE_URL`, `OG_IMAGE`, `GITHUB_URL`, `AUTHOR_NAME`, `AUTHOR_TITLE`, `AUTHOR_URL`, `PAGE_TITLE`, `PAGE_DESCRIPTION` ve `faq` mevcut içe aktarma / sabitleri aynen kullanılır. Tüm özellik değerleri sayfada ve depoda doğrulanabilir bilgilerdir; sahte puan, tarih ya da yer tutucu yoktur. `dateModified` bilerek eklenmedi (içerik güncelleme tarihi güvenilir biçimde tutulmuyor; tutulursa eklenebilir).

```ts
const PAGE_URL = `${SITE_URL}/`;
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
	// Kişisel sitede de aynı @id kullanılırsa iki site aynı varlığı paylaşır.
	person: `${AUTHOR_URL}/#person`
};

const website = {
	'@type': 'WebSite',
	'@id': ids.website,
	url: PAGE_URL,
	name: 'Şifre Oluşturucu',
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
	width: 2121,
	height: 1114,
	caption: 'Şifre Oluşturucu logosu',
	inLanguage: LANG
};

const webApplication = {
	'@type': 'WebApplication',
	'@id': ids.app,
	name: 'Şifre Oluşturucu',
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
		'Şifre gücü göstergesi',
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
	// aggregateRating / review: gerçek kullanıcı verisi yoksa EKLEMEYİN.
};

const organization = {
	'@type': 'Organization',
	'@id': ids.organization,
	name: 'Şifre Oluşturucu',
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
	// Yalnızca doğruladığınız profiller; LinkedIn vb. varsa ekleyin.
	sameAs: ['https://github.com/yavuzyazici']
};

/** Mevcut içerik aynen korunur: FAQ zengin sonucu kalktı, işaretleme zararsız. */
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

/** İsteğe bağlı (S14): açık kaynak depo. Lisansı depodan doğrulamadan `license` eklemeyin. */
const sourceCode = {
	'@type': 'SoftwareSourceCode',
	'@id': ids.sourceCode,
	name: 'Şifre Oluşturucu kaynak kodu',
	codeRepository: GITHUB_URL,
	programmingLanguage: 'TypeScript',
	author: { '@id': ids.person },
	targetProduct: { '@id': ids.app }
};

/**
 * schema.org verisini tek bir bağlı `@graph` olarak, `<script type="application/ld+json">`
 * etiketine basar. `<` kaçışlanarak etiketin erken kapanması engellenir.
 */
export function structuredDataTags(): string {
	const graph = {
		'@context': 'https://schema.org',
		'@graph': [website, webPage, primaryImage, webApplication, organization, person, faqPage, sourceCode]
	};

	return `<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, '\\u003c')}<\/script>`;
}
```

Doğrulama (elle): `@context` https · tüm `@type` değerleri geçerli ve kullanımdan kalkmamış (WebSite, WebPage, ImageObject, WebApplication, Organization, Person, FAQPage, SoftwareSourceCode) · tüm URL'ler mutlak · yer tutucu yok · `@id` referansları kapalı (her referans bir düğüme çözülüyor) · HowTo/ClaimReview/SpecialAnnouncement vb. yok.

Uygulama sonrası kontrol: `npm run build` sonrası `build/index.html` içinde tek `application/ld+json` etiketi olmalı; Rich Results Test'te "Software App" için eksik `aggregateRating/review` uyarısı normaldir (S11). Aynı anda `PAGE_URL` sabitini canonical, `og:url` ve sitemap için de kullanın (S10).

## Kaynak dosya özeti

| Değişiklik | Dosya |
|---|---|
| `applicationCategory` düzeltme, WebApplication, TRY | `src/lib/data/structuredData.ts:21-32` |
| WebPage genişletme, WebSite ekleme | `src/lib/data/structuredData.ts:34-49` |
| Organization / Person ayrımı, logo | `src/lib/data/structuredData.ts:51-58` |
| FAQPage (değişmez, `@id` + `isPartOf`) | `src/lib/data/structuredData.ts:60-71` |
| Tek `@graph` çıktısı | `src/lib/data/structuredData.ts:79-86` |
| Kanonik / og:url eğik çizgi tutarlılığı | `src/routes/+page.svelte:25,31` |
