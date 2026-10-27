# Sitemap Bulguları — https://www.sifreolusturucu.com/sitemap.xml

Denetim tarihi: 2026-10-27 · Araç: `sitemap_discovery.py --json`, curl, Python `xml.etree` doğrulaması.

## Sitemap Skoru: 90/100

Geçerli, erişilebilir, tek URL'lik doğru bir sitemap. Puan kaybı yalnızca eksik `<lastmod>` ve kullanılmayan `<priority>` etiketi nedeniyle.

## Keşif sonucu (`sitemap_discovery.py`)

| Aday | Kaynak | HTTP | Tür | Geçerli |
|---|---|---|---|---|
| `https://www.sifreolusturucu.com/sitemap.xml` | robots.txt `Sitemap:` | 200 | urlset | evet |
| `/sitemap_index.xml`, `/sitemap-index.xml`, `/wp-sitemap.xml` | ortak yollar | 404 | — | — |

`found` listesinde 1 doğrulanmış kayıt var; robots.txt'teki beyan eski/bozuk değil, çalışıyor. Uyarı (warnings) yok.

## Neler iyi

- **XML geçerli:** UTF-8, doğru ad alanı (`http://www.sitemaps.org/schemas/sitemap/0.9`), 198 bayt, 1 URL (50.000 URL / 50 MB sınırının çok altında). Sitemap index gerekmiyor.
- **URL doğru ve temiz:** `<loc>https://www.sifreolusturucu.com/</loc>` → HTTP 200, yönlendirme yok (`redirects=0`), `https` + `www` kanonik host, `robots: index, follow` (noindex yok). Sitemap'teki URL ile sayfanın canonical'ı aynı sayfayı gösteriyor.
- **Kapsam tam:** Ana sayfadaki iç bağlantılar yalnızca `/` ve `#sifre-olusturucu` (sayfa içi çapa); diğer bağlantılar dış site. Yani taramada bulunup sitemap'te olmayan sayfa **yok**; sitemap'te olup 404/yönlendiren fazladan URL de yok.
- **robots.txt'te referanslı:** `Sitemap: https://www.sifreolusturucu.com/sitemap.xml` (mutlak URL, 200).
- **Host yönlendirmeleri:** `http://www…/sitemap.xml` ve `https://sifreolusturucu.com/sitemap.xml` tek adımlı 301 ile `https://www.sifreolusturucu.com/sitemap.xml`'e gidiyor.
- **Otomatik üretim:** Dosya SvelteKit tarafından yayın sırasında prerender ediliyor (`src/routes/sitemap.xml/+server.ts`, `prerender = true`), `SITE_URL` tek kaynaktan alınıyor; yeni sayfa eklenince `pages` dizisine eklemek yeterli.
- Sitemap'ta `news:`/image/video uzantı etiketleri yok; Google'ın kaldırdığı eski etiketler de kullanılmıyor.

## Bulgular

### S1 — `<lastmod>` yok · Düşük
- **Kanıt:** Yanıt gövdesi yalnızca `<loc>` ve `<priority>` içeriyor (`\t\t<priority>1.0</priority>`). HTTP `Last-Modified: Sun, 06 Sep 2026 11:32:01 GMT` (dosyanın yayın zamanı) başlığı var ama bu sitemap içeriği sayılmaz. Son içerik değişikliği (`git log`): 2026-09-06.
- **Etki:** Google `lastmod`'u ancak tutarlı ve doğrulanabilir doğru olduğunda dikkate alır; tek sayfalık sitede kazanç küçük, ama yeniden tarama sinyali ve Bing/Yandex için faydalı.
- **Öneri:** `lastmod` **gerçek** içerik değişikliğini yansıtmalı (her derlemede `new Date()` basmak, değişmeyen içerikte yanlış sinyal üretir). İçerik dosyaları (`src/routes/+page.svelte`, `src/lib/data/faq.ts`, `src/lib/data/sections.ts`) değiştikçe elle güncellenen bir sabit (örn. `LAST_MODIFIED = '2026-09-06'`, W3C Datetime `YYYY-MM-DD`) ya da yayın betiğinde son commit tarihi kullanın.
- **Düzeltme yeri:** **Kod** — `src/routes/sitemap.xml/+server.ts` (satır 6: `pages` dizisine `lastmod` alanı; satır 12: `<lastmod>${page.lastmod}</lastmod>` ekleyin).

### S2 — `<priority>` kullanılıyor · Bilgi
- **Kanıt:** `<priority>1.0</priority>`. Google `priority` ve `changefreq` etiketlerini yok sayar; tek URL'de zaten anlamsız.
- **Öneri:** Kaldırın (zararsız ama gereksiz).
- **Düzeltme yeri:** **Kod** — `src/routes/sitemap.xml/+server.ts:6` (tip) ve `:12` (şablon).

### S3 — `+server.ts`'teki `Content-Type` başlığı canlıda geçerli değil · Bilgi
- **Kanıt:** Kodda `application/xml; charset=utf-8` (satır 19), ancak dosya prerender edilip IIS'ten statik `.xml` olarak servis edildiği için canlı yanıt `Content-Type: text/xml` (charset yok; XML bildirimi `encoding="UTF-8"` içerdiği için sorun yok). `Cache-Control: no-cache` ile servis ediliyor.
- **Öneri:** Gerekmedikçe değişiklik yapmayın; istenirse `static/web.config` `<staticContent>` içine `.xml` için `application/xml; charset=utf-8` mimeMap ekleyin (T4 ile aynı yöntem).
- **Düzeltme yeri:** **Kod** (isteğe bağlı) — `static/web.config`.

### S4 — Kanonik URL biçimi tutarlı değil · Düşük
- **Kanıt:** Sitemap `https://www.sifreolusturucu.com/` (sonda `/`), sayfanın canonical ve `og:url` değerleri `https://www.sifreolusturucu.com` (sonda `/` yok). Kök için eşdeğerdir; yine de her yerde aynı biçim kullanılmalı.
- **Düzeltme yeri:** **Kod** — `src/routes/+page.svelte:25` ve `:31` (`SITE_URL + '/'`). Ayrıntı `technical.md` T5.

### S5 — Sitemap tek URL'den ibaret (yapısal not) · Bilgi
- **Kanıt:** Site tek sayfa; sitemap'in 1 URL içermesi doğru. Konum/doorway sayfası eşiği (30/50) geçerli değil.
- **Not:** İleride ek sayfalar eklenirse (örn. "parola uzunluğu rehberi", "PIN oluşturucu") `pages` dizisine ekleyin; her sayfa için gerçek `lastmod` ve özgün içerik şart. Tek sayfalık yapı içerik ölçeğinde bir sınır olsa da bu sitemap kapsamı dışındadır (içerik/strateji ajanlarına bırakıldı).
- **Düzeltme yeri:** **Kod** — `src/routes/sitemap.xml/+server.ts`.

## Kontrol listesi

| Kontrol | Sonuç |
|---|---|
| Geçerli XML | geçti |
| ≤50.000 URL ve ≤50 MB | geçti (1 URL, 198 B) |
| Tüm URL'ler HTTP 200 | geçti |
| Noindex'li URL | yok |
| Yönlendirilen URL | yok |
| Yalnızca HTTPS | geçti |
| Tüm `<loc>` canonical/kanonik host ile uyumlu | geçti (biçim farkı: S4) |
| robots.txt'te referans | geçti |
| `<lastmod>` geçerli/doğru | **eksik** (S1) |
| Kullanımdan kalkmış etiket (`priority`/`changefreq`) | `priority` var (S2, bilgi) |
| Taranan sayfalar vs sitemap | tam örtüşüyor |
