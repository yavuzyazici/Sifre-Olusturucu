# Performans / Core Web Vitals Bulguları — https://www.sifreolusturucu.com/

Denetim tarihi: 2026-10-27

## Performans Skoru: 82/100 (tahmini — lab/kaynak tabanlı, saha verisi yok)

### Veri durumu (önemli)
- **Saha verisi (CrUX / PSI): alınamadı.** API anahtarı yok. Anahtarsız PageSpeed Insights isteği `429 RESOURCE_EXHAUSTED — Queries per day` döndü (ortak kota tükenmiş; `pagespeed_check.py` iki kez, doğrudan `curl` ile bir kez denendi). Dolayısıyla LCP/INP/CLS için **75. yüzdelik saha değeri yok**, Lighthouse lab skoru yok. Düşük trafikli sitelerde CrUX zaten çoğu zaman bulunmaz.
- **Lab ölçüm:** Browser panelinde (Chrome 152, h2, kısıtlamasız, TR/AB'den) soğuk yükleme için **kaynak zaman çizelgesi (Resource Timing)** alındı. Panel gizli olduğu için `paint` / `largest-contentful-paint` / `layout-shift` girdileri üretilmedi → **LCP, CLS, INP sayısal olarak ölçülemedi**; aşağıdaki değerlendirmeler kaynak koda ve ağ zaman çizelgesine dayanan tahmindir. FID hiçbir yerde kullanılmadı; etkileşim metriği INP'dir.
- Lighthouse CLI kurulmadı (Node 22.19+ gerekir, kurulum yasak).

### Core Web Vitals durumu (tahmin)
| Metrik | Durum | Gerekçe |
|---|---|---|
| LCP (≤2,5 sn) | Büyük olasılıkla **iyi**, mobil yavaş ağda sınıra yaklaşabilir (ölçülmedi) | Prerender HTML (12,7 KB br), 2 render-engelleyici CSS (poppins.css 6,9 KB + uygulama CSS 24,7 KB), 8 font preload'lı. Soğuk yüklemede CSS 868–934 ms'de bitti; en yavaş ekran-üstü varlık logo SVG'si (1,2 sn süre, 1786 ms'de bitti). LCP öğesi muhtemelen hero metni (h1/paragraf) ya da logo. |
| INP (≤200 ms) | Büyük olasılıkla **iyi** (ölçülmedi) | DOM yalnızca 300 öğe; işleyiciler hafif (kaydırıcı `oninput` → 5 `localStorage.setItem` + ≤50 karakterlik üretim; kopyalama animasyonu 620 ms'lik rAF, kare başına O(≤50)). Uzun görev gözlenmedi (panel gizli, yine de kod incelemesinde yok). |
| CLS (≤0,1) | Büyük olasılıkla **iyi** (ölçülmedi) | Tüm `<img>`'lerde `width/height` var; aşağıdaki görseller `loading="lazy"`; SSR'da SSS'ler zaten açık geliyor, hidrasyonda kapanmıyor; şifre alanı açılış betiğiyle hidrasyondan önce dolduruluyor (alan boyutu sabit). Tek risk: `font-display: swap` + yedek font `sans-serif` (aşağıda P7). |

## Neler iyi

- **Prerender/SSG, 49 KB HTML (12,7 KB brotli/zstd)**, DOM yalnızca 300 öğe, 296 etiket.
- **Önbellek politikası doğru:** `/_app/immutable/*` ve `/css/Fonts/*` → `max-age=31536000, immutable`; `/resimler/*` → 30 gün; HTML → `no-cache` (yeni yayın anında görünür). Cloudflare'de hash'li dosyalar `HIT`.
- **Font stratejisi iyi:** 18 `@font-face` tanımlı ama yalnızca gerçekten kullanılan **8 dosya** (4 ağırlık × latin + latin-ext) indirildi ve hepsi `<link rel="preload">` ile önceden isteniyor (55,7 KB); preload edilmemiş font kullanımı yok; `font-display: swap`.
- **Görseller:** 5 içerik görseli WebP (39–65 KB), `width/height` + `loading="lazy"` var; hero arka planı CSS/SVG ile çiziliyor; logo preload edilmiş.
- **Açılış betiği** şifreyi hidrasyondan önce üretiyor → boş alan/yer değiştirme yok (INP/CLS dostu tasarım).
- **Protokol:** HTTP/2 (+ HTTP/3 `alt-svc`), TLS 1.3, HTML için Cloudflare brotli/zstd.
- **Üçüncü taraf betikler engellemiyor:** `gtag.js` `async`, `preconnect` var. Bfcache engelleyicisi yok (`unload`/`beforeunload`/`no-store` yok).
- `preload_check.py` skoru 50/100: Speculation Rules yok (tek sayfa → anlamsız), logo için `fetchpriority="high"` önerisi dışında bir engel yok.

## Ölçümler (soğuk yükleme, Chrome 152, kısıtlamasız)

| Kalem | Değer |
|---|---|
| HTML TTFB (navigation `responseStart`, bağlantı kurulumu dahil) | 563 ms |
| `curl` ile 5 tekrar: TTFB | 0,39 – 0,63 sn (DNS 12–15 ms, TCP 120–160 ms, TLS 230–300 ms) |
| `Server-Timing` | `cfEdge;dur=18, cfOrigin;dur=173`, `cf-cache-status: DYNAMIC` (HTML her istekte kaynağa gidiyor) |
| Render-engelleyici CSS bitişi | poppins.css 868 ms; uygulama CSS 934 ms |
| Font dosyaları (8 adet, 55,7 KB) | 725 – 1164 ms'de bitti |
| JS (10 modül) transfer | **114 KB** (çözülmüş 111 KB) |
| Hidrasyon (`DOMContentLoaded`) | 1762 ms |
| Logo SVG (5,4 KB, ekran üstü) | 1786 ms'de bitti (süre 1212 ms) |
| `load` olayı | 2421 ms (gtag.js 2321 ms'de bitiyor, `load`'u o geciktiriyor) |
| İlk-taraf toplam transfer (lazy görseller ve gtag hariç) | ≈ 221 KB |
| Lazy görseller (5 WebP) | ≈ 232 KB (yalnızca kaydırınca) |

## Bulgular

### P1 — JS ve CSS "gzip" etiketli ama sıkıştırılmamış (stored/level 0) · Orta
- **Kanıt:** Chrome'un gerçek `Accept-Encoding: gzip, deflate, br, zstd` başlığıyla Cloudflare `Content-Encoding: gzip` döndürüyor, ama gövde ham boyutundan yalnızca 23 bayt büyük (gzip başlığı+kuyruğu+stored blok):

  | Dosya | Tel üzerindeki | Ham | Brotli (`Accept-Encoding: br`) |
  |---|---|---|---|
  | `_app/immutable/assets/0.CPAJhW93.css` | 24.438 B | 24.415 B | 6.142 B |
  | `_app/immutable/chunks/CNDTdSFF.js` | 45.640 B | 45.612 B | (gzip -9 ≈ 17.290 B) |
  | `_app/immutable/chunks/I7IEh-5I.js` | 26.670 B | 26.647 B | (gzip -9 ≈ 10.216 B) |
  | `_app/immutable/nodes/2.CsOXlClb.js` | 25.397 B | 25.374 B | 9.489 B |
  | `css/Fonts/poppins.css` | 6.565 B | 6.542 B | ≈ 513 B (gzip -9) |

  Tarayıcı kaynak zaman çizelgesinde de `encodedBodySize ≈ decodedBodySize`. Yani toplamda ≈ **90–95 KB** (ilk-taraf transferin ≈ %43'ü) boşuna iniyor; üstelik CSS render-engelleyici. Cloudflare, kaynağın zaten `gzip` dediği yanıtı yeniden sıkıştırmıyor ve 1 yıllık `immutable` olduğu için bu hâliyle önbellekte duruyor (`Age: 33334`, `HIT`).
- **Olası neden (dışarıdan doğrulanamaz):** IIS'in sık-erişilmeyen statik dosyaları "dinamik sıkıştırma" ile (varsayılan seviye 0) göndermesi. `static/web.config` satır 58: `<urlCompression doStaticCompression="true" doDynamicCompression="true" />`.
- **Öneri:**
  1. `static/web.config:58`'i `doDynamicCompression="false"` yapıp deneyin: kaynak, statik sıkıştırma eşiğine girmeyen dosyaları sıkıştırmadan (identity) verir ve Cloudflare brotli/zstd'yi kendisi uygular. (Alternatif: barındırıcıdan IIS `dynamicCompressionLevel`'in yükseltilmesi veya `frequentHitThreshold`'un 1'e çekilmesi.)
  2. Yayından sonra Cloudflare'de `/_app/immutable/*` ve `/css/Fonts/poppins.css` için **önbelleği temizleyin** (purge) — aksi halde bozuk sıkıştırılmış kopya bir yıl boyunca servis edilir.
  3. Doğrulama: `curl -s -o /dev/null -w "%{size_download}\n" -H "Accept-Encoding: gzip, deflate, br, zstd" https://www.sifreolusturucu.com/_app/immutable/assets/<dosya>.css` → ≈ 6 KB civarı çıkmalı.
- **Beklenen etki:** İlk-taraf transferde ≈ −95 KB; render-engelleyici CSS'de −18 KB → mobil/yavaş ağda FCP/LCP'de yüzlerce ms kazanç.
- **Düzeltme yeri:** **Kod** `static/web.config:58` (dene/doğrula) + **Cloudflare cache purge** + (gerekirse) **barındırıcı/Plesk IIS ayarı**.

### P2 — HTML Cloudflare'de önbelleğe alınmıyor; her istek Plesk/IIS kaynağına gidiyor · Düşük
- **Kanıt:** `cf-cache-status: DYNAMIC`, `Cache-Control: no-cache`, `Server-Timing: cfOrigin;dur=173`; 5 ölçümde TTFB 0,39–0,63 sn (web.dev "iyi" eşiği 0,8 sn altında, yani sorun değil ama iyileştirilebilir).
- **Öneri:** Site tamamen statik. Cloudflare → Caching → Cache Rules: `www.sifreolusturucu.com/` için "Eligible for cache", Edge TTL örn. 4 saat–1 gün, Browser TTL "Respect origin" (tarayıcı yine `no-cache` ile doğrulasın). Her yayında Purge Everything (veya URL purge). Kazanç: TTFB ≈ 0,15–0,3 sn düşebilir, kaynak sunucu yükü azalır.
- **Düzeltme yeri:** **Cloudflare**. (Kod tarafında yalnızca `static/web.config:48` `clientCache` davranışı etkiler; HTML için `no-cache` kalmalı.)

### P3 — Logo SVG: ekran üstündeki en yavaş varlık, kısa önbellek · Düşük
- **Kanıt:** `/sifre-olusturucu.svg` 1212 ms sürede 1786 ms'de bitti (aynı anda 8 font + 2 CSS + JS ile yarışıyor); `Cache-Control: max-age=14400` (4 saat, Cloudflare tarayıcı TTL'i) ve `cf-cache-status: REVALIDATED`; `web.config`'teki uzun süreli kurallar yalnızca `_app/immutable`, `css/Fonts`, `resimler` yollarına uygulanıyor. 13 KB çözülmüş (yazı yoldan çizilmiş logo).
- **Öneri:** (a) `src/lib/components/SiteHeader.svelte`'deki `<img>`'e `fetchpriority="high"` ekleyin (`preload_check.py` de aynısını öneriyor) ve `decoding="async"`'i kaldırın veya `sync` yapın; (b) logoyu `static/resimler/` altına taşıyıp (30 gün önbellek) `src/app.html:31` preload'unu ve `structuredData.ts:56`'daki `logo` URL'sini güncelleyin ya da `web.config`'e bu dosya için `<location>` kuralı ekleyin; (c) SVG'yi `svgo` ile sadeleştirin.
- **Düzeltme yeri:** **Kod** — `src/lib/components/SiteHeader.svelte`, `src/app.html:31`, `static/web.config`.

### P4 — 404 sayfası 3,26 MB GIF yüklüyor · Düşük
- **Kanıt:** `src/routes/+error.svelte:28` → `/resimler/404-page.gif`, `Content-Length: 3257602`. Yalnızca 404 sayfasında yükleniyor (Googlebot 404'ü indekslemez) ama eski/yanlış bir bağlantıdan gelen kullanıcı 3,3 MB indirir.
- **Öneri:** Animasyonu WebP/animated-AVIF veya `<video>` (≤200 KB), ya da CSS/SVG çizimle değiştirin; mobilde gizleyin.
- **Düzeltme yeri:** **Kod** — `src/routes/+error.svelte:28`, `static/resimler/404-page.gif`.

### P5 — JS 111 KB (çözülmüş) / 114 KB (tel): çoğunlukla çerçeve çalışma zamanı · Düşük
- **Kanıt:** `CNDTdSFF.js` 45,6 KB (SvelteKit istemci), `I7IEh-5I.js` 26,6 KB (Svelte iç), `nodes/2.CsOXlClb.js` 25,4 KB (sayfa+bileşenler). P1 düzelince ≈ 41 KB'a iner.
- **Öneri:** Araç zaten JS ile çalıştığı için hidrasyon gerekli; ek iş yapmadan önce P1'i çözün. İsteğe bağlı: bundle çözümlemesi (`vite-bundle-visualizer`) ile kullanılmayan kod aranabilir. `data-sveltekit-preload-data="hover"` (`src/app.html:56`) tek sayfada anlamsız ama zararsız.
- **Düzeltme yeri:** **Kod** (isteğe bağlı).

### P6 — Üçüncü taraf: GA4 + Cloudflare Web Analytics çift analitik · Düşük
- **Kanıt:** `gtag.js` (async, 2,3 sn'de bitiyor, `load` olayını geciktiriyor); ayrıca Cloudflare'in otomatik enjekte ettiği `static.cloudflareinsights.com/beacon.min.js` ve `/cdn-cgi/rum` isteği.
- **Öneri:** İkisinden birini bırakın (Cloudflare → Web Analytics → otomatik enjeksiyonu kapat) — iki ek istek ve iki betik daha az olur; gtag'ı etkileşimden/`requestIdleCallback`'ten sonra yüklemek `load` süresini kısaltır (CWV'yi etkilemez).
- **Düzeltme yeri:** **Cloudflare** (beacon), **Kod** `src/app.html:40–51` (gtag).

### P7 — Yazı tipi değişimi için CLS riski (teorik) · Düşük
- **Kanıt:** `src/app.css:115` `font-family: 'Poppins', sans-serif` + `font-display: swap`; yedek font (Arial/Helvetica) Poppins'ten dar; font ilk boyamadan sonra gelirse h1/paragraf yeniden akar (mobilde h1 satır kırılımı değişebilir). 8 preload bunu büyük ölçüde engelliyor; fontlar CSS'ten (934 ms) önce/aynı anda (725–1164 ms) bitti, yani yakın bir yarış.
- **Öneri:** Yedek için metrik-uyumlu `@font-face` (`size-adjust`, `ascent-override`) tanımlayın veya yalnızca 400/600 ağırlıklarını kritik tutup diğerlerini `font-display: optional` yapın. Önce gerçek CLS'i (Chrome DevTools → Performance veya PSI kotası gelince) ölçün.
- **Düzeltme yeri:** **Kod** — `src/app.css` (satır ~115) ve `static/css/Fonts/poppins.css`.

### P8 — Önbellek/başlık ayrıntıları · Bilgi
- `sitemap.xml` `Content-Type: text/xml` (IIS statik MIME) — `+server.ts`'teki `application/xml; charset=utf-8` prerender edilmiş dosyada geçerli olmuyor; sorun yaratmaz.
- `robots.txt`: `Cache-Control: max-age=14400` (Cloudflare); güncelleme en fazla 4 saat gecikir.
- `favicon.ico`/`favicon.png` aynı 4 saatlik TTL'de; zararsız.

## Öncelik sırası (beklenen etkiye göre)
1. **P1** JS/CSS sıkıştırma (−95 KB, render-engelleyici CSS −18 KB) — `static/web.config:58` + Cloudflare purge.
2. **P2** HTML'i Cloudflare'de önbelleğe alma (TTFB −0,15–0,3 sn) — Cloudflare Cache Rule.
3. **P3** Logo `fetchpriority="high"` + uzun önbellek — `SiteHeader.svelte`, `app.html:31`.
4. **P4/P6/P7** 404 GIF, çift analitik, font yedek metrikleri.
5. PSI kotası/anahtar sağlanınca CrUX (PHONE) + Lighthouse mobil çalıştırılıp LCP/CLS/INP gerçek değerleri tekrar doğrulansın.
