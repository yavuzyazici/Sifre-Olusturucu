# sifreolusturucu.com — Aksiyon Planı

Tamamlanan kod düzeltmeleri `FULL-AUDIT-REPORT.md` içindeki "Uygulanan Düzeltmeler" tablosunda. Aşağıdakiler hâlâ açık. Her madde için "nasıl anlarız?" kontrolü ve izlenecek gösterge verilmiştir.

## Faz 1 — Yayın (bu hafta)

1. **Değişiklikleri yayınla:** `npm run build`, ardından `build/` içeriğini sunucuya yükle ve Cloudflare önbelleğini temizle.
   - Kontrol: `curl -s https://www.sifreolusturucu.com/sitemap.xml` 3 URL döndürmeli. `/hakkinda/`, `/gizlilik/` ve `/llms.txt` 200 vermeli, `llms.txt` için `Content-Type: text/plain; charset=utf-8` gelmeli.
2. **Google Search Console:** site haritasını yeniden gönder, `/hakkinda/` ve `/gizlilik/` için URL denetimi ile dizine ekleme iste. Rich Results Test ile ana sayfa şemasını doğrula.
   - Gösterge: GSC → Sayfalar raporunda 3 dizine eklenmiş URL.
3. **KVKK / çerez onayı (High, hukuki):** Google Analytics çerez kullanıyor ve sitede çerez onayı yok. `/gizlilik/` sayfası bilgilendirme yapıyor ama hukuki yeterliliği bir uzmana doğrulatın. Gerekirse onay modu (Consent Mode v2) ile GA'yı onaydan sonra çalıştırın.

## Faz 2 — Sunucu / Cloudflare (2–3 hafta)

| # | Önem | Konu | Nerede | Kanıt |
|---|---|---|---|---|
| 1 | Medium | gzip isteyen istemcilere CSS/JS sıkıştırılmadan gidiyor (gzip "stored" blok). Brotli istemciler etkilenmiyor | IIS statik sıkıştırma düzeyi / `web.config` `urlCompression`; Cloudflare | `curl -H "Accept-Encoding: gzip"` → 24 438 B (ham 24 415 B); brotli → 6 142 B |
| 2 | Medium | HSTS yok | Cloudflare → SSL/TLS → Edge Certificates → HSTS (önce kısa `max-age`) | yanıt başlıklarında `Strict-Transport-Security` yok |
| 3 | Medium | CSP yok | Önce `Content-Security-Policy-Report-Only`; GA ve Cloudflare beacon kaynaklarına izin verin | yanıt başlıkları |
| 4 | Low | HTML Cloudflare'de önbelleğe alınmıyor (DYNAMIC), TTFB 0,4–0,6 sn | Cloudflare Cache Rule (HTML için kısa TTL + yayında temizleme) | `cf-cache-status: DYNAMIC` |
| 5 | Low | `x-powered-by-plesk` başlığı sızıyor | Plesk ayarı (web.config `X-Powered-By` kaldırması bunu kapsamıyor) | yanıt başlıkları |
| 6 | Low | `/404.html` ve `/index.html` 200 dönüyor (kopya URL) | IIS kural/yönlendirme | curl |
| 7 | Low | Plesk'in süresi dolmuş varsayılan `/.well-known/security.txt` dosyası yayında | Plesk / sunucu | `findings/agentic.md` A6 |
| 8 | Info | Yalnızca `Accept: text/markdown` başlığıyla gelen istek 406 dönüyor | Plesk / Cloudflare | `findings/agentic.md` A5 |

Kontrol: `curl -sI` ile başlıklar, sıkıştırma testi, PageSpeed Insights (bir API anahtarıyla).

## Faz 3 — İçerik ve Otorite (2. ay)

- **Yazar sinyali:** `/hakkinda/` sayfasına doğrulanabilir bir kısa biyografi (rol, deneyim) ve LinkedIn gibi profiller eklenebilir. Person şemasındaki `sameAs`'e de aynı profiller girer (`src/lib/data/structuredData.ts`). Yalnızca gerçek bilgi kullanın.
- **Backlink/otorite:** GitHub deposu README'sinde siteye bağlantı verin; README görselleri şu an 404 (`README.md`, `README-TR.md`). Depoya LICENSE ekleyin (`package.json` "ISC" diyor). Moz/Bing Webmaster anahtarları alınırsa `/seo backlinks` gerçek veriyle tekrar çalıştırılabilir.
- **İçerik genişletme (isteğe bağlı):** "Hatırlanabilir (kelime tabanlı) şifre" modu ayrı bir arama niyetini karşılar (`findings/sxo.md`). Yalnızca sayı değişen programatik sayfalardan ("8 karakterli şifre oluşturucu" vb.) kaçının.
- **404 sayfası:** `static/resimler/404-page.gif` 3,26 MB. WebP/MP4'e dönüştürülebilir (`src/routes/+error.svelte`).

## Faz 4 — Küçük iyileştirmeler / İzleme

- `robots.txt` yapay zekâ politikası (Content-Signal; eğitim için evet/hayır) bir iş kararıdır. Seçenekler `findings/geo.md` §1 ve §1b'de. Şu anki `Allow: /` her şeyi açık bırakıyor.
- Yenileme animasyonu sırasında input değeri ~0,6 sn karışık kalıyor; ajanlar yanlış değer okuyabilir (`findings/agentic.md` A1).
- Dokunma hedefleri < 44 px; onay kutusu kontrastı 1,33:1 (`findings/visual.md`, `src/app.css`).
- `CONTENT_UPDATED` (`src/lib/data/structuredData.ts`) içerik her değiştiğinde güncellenmeli: sayfadaki tarih, `dateModified` ve sitemap `lastmod` buradan beslenir. Tavsiyeleri yılda bir NIST revizyonlarına karşı gözden geçirin.
- Değişiklik izleme: `/seo drift baseline https://www.sifreolusturucu.com/` ile yayından sonra temel ölçüm alın.

### İzlenecek öncü göstergeler
- GSC: "şifre oluşturucu", "güçlü şifre oluşturucu", "rastgele şifre oluşturucu" sorgularında gösterim ve TO (yeni title/description'ın etkisi 2–4 haftada görülür).
- GSC Sayfalar: 3 URL dizinde mi?
- GA: ana sayfada ortalama etkileşim süresi (yeni "Nasıl Çalışır?" ve tablo bölümleri).
