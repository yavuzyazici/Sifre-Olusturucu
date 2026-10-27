# Teknik SEO Bulguları — https://www.sifreolusturucu.com/

Denetim tarihi: 2026-10-27 · Araçlar: claude-seo (sitemap_discovery, render_page, agentic_check, agent_ux_check, preload_check, capture_screenshot), curl, openssl, Browser paneli (Chrome 152).

## Teknik SEO Skoru: 84/100

Skor yalnızca ölçülebilen kategorilerden hesaplandı. Core Web Vitals saha verisi (CrUX/PSI) alınamadığı için "ölçülmedi" sayıldı; ayrıntı `performance.md` içinde. Güvenlik başlıkları sıralama sinyali olarak düşük ağırlıkla değerlendirildi.

| Kategori | Durum | Skor |
|---|---|---|
| Taranabilirlik (robots, sitemap, noindex) | geçti | 92/100 |
| İndekslenebilirlik (canonical, kopya URL) | geçti (küçük uyarılar) | 88/100 |
| Güvenlik (HTTPS + başlıklar) | uyarı | 60/100 |
| URL yapısı / yönlendirmeler | geçti | 95/100 |
| Mobil | geçti | 90/100 |
| Core Web Vitals | ölçülmedi (kısmi, bkz. performance.md) | — |
| Yapılandırılmış veri | geçti | 82/100 |
| JavaScript render | geçti | 98/100 |
| IndexNow | uygulanmamış | 30/100 |

## Neler iyi

- **Tam statik/prerender çıktı.** Ham HTML'de JS olmadan 858 kelime var (`agentic_check` server-rendered = pass); `is_spa=false`. `<title>`, description, canonical, robots meta, Open Graph, JSON-LD hepsi ilk yanıtta (JSON-LD ilk ~4,8 KB içinde; HTML toplam 49 KB, Googlebot 2 MB sınırının çok altında).
- **HTTPS düzgün.** TLS 1.3, Google Trust Services (Cloudflare) sertifikası, geçerlilik 2026-10-27 → 2027-01-25; HTTP/2 + HTTP/3 (`alt-svc: h3`), IPv6 mevcut.
- **Yönlendirmeler tek adım.** `http://sifreolusturucu.com/`, `http://www…`, `https://sifreolusturucu.com/` (ve `/sitemap.xml` için aynısı) → tek 301 ile `https://www.sifreolusturucu.com/…`. Zincir yok.
- **Gerçek 404.** Olmayan yol 404 durum kodu döner (`catch_all_200: false`); 404 sayfası `/_app/...` yollarını mutlak verdiği için derin yollarda da bozulmaz.
- **robots.txt** 200, `Allow: /`, geçerli bir `Sitemap:` satırı var; `/_app/` ve CSS/JS engellenmemiş. robots.txt ve sitemap.xml 5xx dönmüyor.
- **Kopya içerik kontrolü:** `?utm=1` gibi parametreli URL aynı HTML + canonical ile geliyor (sorun değil). `/web.config` dışarıya sunulmuyor (404).
- **Güvenlik başlıkları (kısmen):** `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` var; `X-Powered-By: PHP` vb. PHP işareti yok (PHP kritik-RCE advisory kapsamı dışında).
- **Mobil:** viewport meta doğru, yatay kaydırma yok (Browser paneli 375 px'te `scrollWidth <= innerWidth`), yazı boyutu okunaklı, ara sayfa/interstitial yok. Geri tuşu manipülasyonu yok (`src/` içinde `pushState`/`replaceState`/`history` kullanımı bulunmadı).
- **Agent-UX 92/100** (yerel sezgisel skor, Lighthouse "Agentic Browsing" kesri değil): 20 gerçek `<button>`, 8 `<a>`, erişilebilirlik ağacında isimsiz etkileşimli öğe yok.
- **Yapılandırılmış veri:** 4 JSON-LD bloğu, hepsi geçerli JSON (SoftwareApplication+Offer, WebPage+Person, Organization, FAQPage 16 soru).

## Bulgular

### T1 — HSTS (Strict-Transport-Security) yok · Orta
- **Kanıt:** `curl -I https://www.sifreolusturucu.com/` yanıtında `strict-transport-security` başlığı yok (hem HTML hem statik dosyalarda).
- **Etki:** İlk http isteği Cloudflare'de 301 ile https'e gidiyor ama tarayıcı bunu hatırlamıyor; SSL-strip riski sürüyor. Doğrudan sıralama etkisi çok düşük (HTTPS zaten sağlanıyor), bu bir güvenlik sertleştirmesi. Siteyi "şifre üretimi" için güvenle kullanan ziyaretçiler açısından anlamlı.
- **Öneri:** Önce `max-age=300` ile başlayıp birkaç gün sonra `max-age=31536000`'e çıkın. `includeSubDomains`/`preload`'ı, diğer alt alan adlarını kontrol etmeden eklemeyin.
- **Düzeltme yeri:** **Sunucu/Cloudflare** (tercih): Cloudflare → SSL/TLS → Edge Certificates → HSTS. **Kod (alternatif):** `static/web.config` satır 61–67 `<customHeaders>` bloğuna `<add name="Strict-Transport-Security" value="max-age=31536000" />` eklenebilir (başlık http yanıtında tarayıcılarca yok sayılır, zararı yok; ama önce Cloudflare SSL modunun Full/Strict olduğunu doğrulayın).

### T2 — Content-Security-Policy yok · Orta (güvenlik; sıralama etkisi yok)
- **Kanıt:** Yanıt başlıklarında `content-security-policy` yok. Sayfa, `www.googletagmanager.com` (gtag.js) ve Cloudflare'in otomatik enjekte ettiği `static.cloudflareinsights.com/beacon.min.js` betiklerini üçüncü taraf olarak çalıştırıyor.
- **Etki:** Ürünün vaadi "tarayıcıda üretilir, hiçbir yere gönderilmez". Üçüncü taraf bir betik ele geçirilirse `#generated-password` alanını okuyabilir; CSP bu yüzeyi daraltır. Bu bir sıralama faktörü değil.
- **Öneri:** Önce `Content-Security-Policy-Report-Only` ile deneyin. Başlangıç noktası: `default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://static.cloudflareinsights.com; connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://cloudflareinsights.com; img-src 'self' data: https://*.google-analytics.com https://*.googletagmanager.com; style-src 'self' 'unsafe-inline'; font-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'self'`. `'unsafe-inline'` şu an gerekli: `src/app.html` içinde iki satır içi betik (gtag başlatma ve şifre açılış betiği) var; ileride `svelte.config.js` → `kit.csp` (hash modu) ve app.html betiklerinin sabit hash'lenmesiyle kaldırılabilir.
- **Düzeltme yeri:** **Kod** — `static/web.config` `<customHeaders>` (satır 61–67). Alternatif: Cloudflare Transform Rules → Modify Response Header.

### T3 — `X-Powered-By-Plesk: PleskWin` başlığı sızıyor · Düşük
- **Kanıt:** Tüm yanıtlarda `x-powered-by-plesk: PleskWin`. `web.config` yalnızca `X-Powered-By`'ı kaldırıyor (satır 62).
- **Öneri:** Sürüm bilgisi vermese de barındırma yığınını açığa vuruyor. `<remove name="X-Powered-By-Plesk" />` satırını ekleyin (Plesk başlığı sunucu düzeyinde eklendiği için çalışıp çalışmadığını deneyip doğrulayın); olmazsa Cloudflare Transform Rule ile silin.
- **Düzeltme yeri:** **Kod** `static/web.config:62` (dene/doğrula) veya **Cloudflare**.

### T4 — HTML `Content-Type` başlığında charset yok · Düşük
- **Kanıt:** `Content-Type: text/html` (charset yok). `<meta charset="utf-8" />` `src/app.html` satır 4'te, ilk 1024 bayt içinde; `render_page.py` çıktısında Türkçe karakterler doğru çözüldü, yani pratik bir bozulma görülmedi.
- **Öneri:** Başlıkta da belirtmek, meta'ya güvenmeyen istemciler (bazı HTTP kütüphaneleri/bot'lar ISO-8859-1'e düşer) için sigorta olur.
- **Düzeltme yeri:** **Kod** — `static/web.config` `<staticContent>` içine (satır ~41 civarı) `<remove fileExtension=".html" />` + `<mimeMap fileExtension=".html" mimeType="text/html; charset=utf-8" />`.

### T5 — Canonical / og:url sonda `/` olmadan, sitemap `/` ile · Düşük (kozmetik)
- **Kanıt:** `<link rel="canonical" href="https://www.sifreolusturucu.com"/>` ve `og:url` aynı biçimde; sitemap `<loc>https://www.sifreolusturucu.com/</loc>`. HTTP düzeyinde kök için ikisi eşdeğer ve Google normalize eder, ancak tutarlılık için tek biçim seçilmeli.
- **Öneri:** Kök URL'yi her yerde `https://www.sifreolusturucu.com/` yapın.
- **Düzeltme yeri:** **Kod** — `src/routes/+page.svelte:25` (`href={SITE_URL + '/'}`), `:31` (`og:url`); `src/lib/data/structuredData.ts:9` (isteğe bağlı: `Organization.url`).

### T6 — `/index.html` ve `/404.html` doğrudan 200 dönüyor · Düşük
- **Kanıt:** `GET /index.html` → 200 (ana sayfanın aynısı; canonical kökü gösterdiği için tolere edilebilir). `GET /404.html` → 200, `Content-Type: text/html` (SvelteKit fallback kabuğu; içerikteki `noindex` yalnızca istemci tarafında `+error.svelte` ile gelir).
- **Öneri:** `/404.html` için `X-Robots-Tag: noindex` ekleyin; `/index.html`'i `/`'e 301'lemek isterseniz URL Rewrite modülü gerekir (web.config'de hazır yorum bloğu var, satır 74–94).
- **Düzeltme yeri:** **Kod** — `static/web.config`: `<location path="404.html"><system.webServer><httpProtocol><customHeaders><add name="X-Robots-Tag" value="noindex" /></customHeaders></httpProtocol></system.webServer></location>`.

### T7 — Favicon bildirimleri tutarsız · Düşük
- **Kanıt:** `src/app.html:7` → `<link rel="icon" href="/favicon.ico" type="image/x-icon" sizes="512x512">`, ancak `static/favicon.ico` içinde tek bir **256×256** görüntü var; `favicon.png` 512×512. Google, favicon'un 48 px'in katı bir kare olmasını (ve tercihen 48×48+) ister; `sifre-olusturucu.svg` ise tam logo (yazılı), ikon değil.
- **Öneri:** `<link rel="icon" href="/favicon.ico" sizes="any">` + `<link rel="icon" href="/favicon.png" type="image/png" sizes="192x192">` (192 veya 48/96 px PNG üretin). `og:image` 2121×1114 (≈1,9:1) kabul edilebilir; `og:image:width/height` eklemek isteğe bağlı.
- **Düzeltme yeri:** **Kod** — `src/app.html:7–8` ve `static/` altına yeni PNG.

### T8 — IndexNow uygulanmamış · Düşük
- **Kanıt:** Kök dizinde IndexNow anahtar dosyası/meta işareti saptanmadı.
- **Öneri:** Tek sayfalık sitede kazanç küçük; yine de Bing/Yandex/Naver için Cloudflare **Crawler Hints** (Caching → Configuration) tek tıkla IndexNow sinyali verir, ya da yayın sonrası `indexnow_submit.py` kullanılabilir.
- **Düzeltme yeri:** **Cloudflare** (veya yayın betiği).

### T9 — Yapılandırılmış veri notları · Düşük / Bilgi
- **Kanıt:** `structuredData.ts:30` `priceCurrency: 'USD'` (Türkçe site; ücretsiz olduğu için `price: 0.00` sorun değil). Organization iki kez geçiyor (WebPage.publisher içinde ve ayrı blok olarak). FAQPage: 2023'ten beri Google bu zengin sonucu yalnızca otorite sitelerine (devlet/sağlık) gösteriyor; SoftwareApplication zengin sonucu `aggregateRating`/`review` ister, yok → şema hata değil, ama SERP zengin sonucu beklenmemeli (LLM/AI özetleri için yine de değerli).
- **Öneri:** `priceCurrency` `TRY` yapın veya kaldırın; ayrıntılı doğrulama `seo-schema` kapsamında.
- **Düzeltme yeri:** **Kod** — `src/lib/data/structuredData.ts:30`.

### T10 — AI tarayıcıları ve ajan erişimi · Bilgi
- **Kanıt:** `robots.txt` yalnızca `User-agent: *` / `Allow: /` içeriyor; GPTBot, OAI-SearchBot, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, CCBot hepsi `*` grubuna düşüp **izinli**. `/llms.txt` 404 (Lighthouse bunu "uygulanamaz" sayar). `Content-Signal` yok. `/.well-known/*` yok (uygulanamaz).
- **Öneri:** Eğitim ile arama botları arasında farklı bir politika istiyorsanız adlandırılmış gruplar ekleyin (örn. eğitim botlarını engelleyip `OAI-SearchBot`/`Claude-SearchBot`'u açık bırakmak). İstemiyorsanız mevcut durum sorun değil. İsteğe bağlı: küçük bir `llms.txt`.
- **Düzeltme yeri:** **Kod** — `static/robots.txt` (+ yeni `static/llms.txt`).

### T11 — Dokunma hedefleri · Bilgi
- **Kanıt:** Ekran görüntüsüne göre uzunluk "−/+" düğmeleri ≈ 35×32 CSS px, onay kutuları ≈ 24 px. WCAG 2.2 AA (≥ 24 px) sağlanıyor; 48 px rahat hedefin altında.
- **Düzeltme yeri:** **Kod** — `src/lib/components/PasswordGenerator.svelte` (−/+ düğmelerine `min-h-12 min-w-12` gibi), isteğe bağlı.

### T12 — Analitik / gizlilik notu (kapsam dışı, bilgi) · Bilgi
- **Kanıt:** GA4 (`G-R7H1YBH557`) onay bandı olmadan yükleniyor; Cloudflare Web Analytics beacon'ı da ek olarak otomatik enjekte ediliyor (`/cdn-cgi/rum` istekleri görüldü).
- **Not:** KVKK/GDPR uyumu bu denetimin kapsamı dışında; çift analitik ve gereksiz üçüncü taraf isteği performans için `performance.md`'de ele alındı.

## Kapsam özeti (kod ile / sunucuda düzeltilecekler)

| Kod ile düzeltilebilir (repo) | Sunucu / Cloudflare tarafı |
|---|---|
| T2 CSP, T3, T4, T6 (`static/web.config`) | T1 HSTS (Cloudflare önerilir), T8 Crawler Hints |
| T5 (`+page.svelte`, `structuredData.ts`) | T3 yedek: Cloudflare Transform Rule |
| T7 (`src/app.html`, `static/`) | |
| T9 (`structuredData.ts`), T10 (`static/robots.txt`), T11 | |
