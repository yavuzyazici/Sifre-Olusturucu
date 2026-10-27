# sifreolusturucu.com — Tam SEO Denetim Raporu

- **Tarih:** 27 Ekim 2026
- **Araç:** Claude SEO skill v2.5.0 (AgriciDaniel/claude-seo), proje kapsamında `.claude/` altına kurulu
- **Denetlenen adres:** https://www.sifreolusturucu.com/ (kanonik host www; apex ve http → 301 → https://www.)
- **Altyapı:** SvelteKit 2 + Svelte 5 + Tailwind 4, `adapter-static` (önceden render), IIS/Plesk, önünde Cloudflare
- **İşletme türü:** Ücretsiz web aracı / yardımcı uygulama (tek sayfa, hesap yok)
- **Kapsam:** Teknik, performans, site haritası, içerik/E-E-A-T, sayfa içi, SXO, şema, görseller, görsel/mobil, GEO, ajan hazırlığı, backlink (ücretsiz katman)
- **Atlanan modüller:** Google (GSC/PSI/CrUX/GA4), Matomo, Moz, Bing, DataForSEO: kimlik bilgisi yok. Yerel SEO, e-ticaret, drift: uygun değil / temel ölçüm yok.

Ayrıntılı bulgular `findings/` klasöründedir; ham araç çıktıları `raw/`, ekran görüntüleri `screenshots/` altındadır.

## SEO Sağlık Skoru (denetim anı, düzeltmelerden önce): 68/100

Skill'in ağırlıklarıyla hesaplanmıştır. Puanlar sezgiseldir (Claude SEO modeli), Google sinyali değildir.

| Kategori | Ağırlık | Puan | Kaynak |
|---|---|---|---|
| Teknik SEO | %22 | 84 | `findings/technical.md` |
| İçerik kalitesi (E-E-A-T 35) | %23 | 42 | `findings/content.md` |
| Sayfa içi SEO | %20 | 68 | `findings/onpage.md` |
| Şema / yapılandırılmış veri | %10 | 66 | `findings/schema.md` |
| Performans (CWV, tahmini) | %10 | 82 | `findings/performance.md` |
| Yapay zekâ arama hazırlığı (GEO 61, ajan 84) | %10 | 72 | `findings/geo.md`, `findings/agentic.md` |
| Görseller | %5 | 80 | `findings/images.md` |

Diğer: Site haritası 90 (`sitemap.md`), SXO boşluk skoru 56 (`sxo.md`), görsel/mobil 82 (`visual.md`), backlink: yetersiz veri (`backlinks.md`, yalnızca Common Crawl).

## Yönetici Özeti

Site teknik olarak sağlam: önceden render edilmiş HTML, tek adımlı 301'ler, TLS 1.3, geçerli site haritası, doğru 404, iyi font yükleme. Asıl zayıflık **içerik doğruluğu ve güven sinyalleri**ydi. Bir güvenlik aracı olarak sayfa, NIST SP 800-63B-4 ile çelişen tavsiyeler veriyordu ve güç göstergesi yanıltıcıydı.

### En kritik 5 sorun (denetim anı)
1. **High:** Şifre tavsiyeleri NIST SP 800-63B-4 ile çelişiyordu: "sık sık değiştirin", "P@ssw0rd123!" ve "BüyükElma3!" güvenli diye sunuluyordu, "en az 10 / 8–10 karakter" deniyordu.
2. **High:** Güç göstergesi yalnızca uzunluğa bakıyordu; 12 rakam (~40 bit) "Çok güçlü" görünüyordu.
3. **High:** Gizlilik/hakkında/iletişim sayfası yoktu, oysa sitede Google Analytics çalışıyor.
4. **Medium:** Şema dört kopuk bloktan oluşuyordu: `applicationCategory: 'Utility'` geçersiz, `@id`/`@graph` yok, `WebSite` düğümü yok.
5. **Medium:** Aracın asıl farkı (tarayıcıda kriptografik üretim) sayfada alıntılanabilir metin olarak yoktu. İç bağlantı yoktu (tek URL).

### Hızlı kazanımlar (uygulandı)
Title ve meta description yeniden yazıldı. Canonical biçimi düzeltildi. Görsel boyutları doğru verildi. Mobilde taşan sütunlar düzeltildi. Site haritasına `lastmod` eklendi.

## Uygulanan Düzeltmeler (repo, `main`)

| Commit | Kapsam | Kapatılan bulgular |
|---|---|---|
| Base password strength on entropy instead of length | `src/lib/password.ts`, `src/app.html`, `PasswordGenerator.svelte`. Güç = uzunluk × log2(havuz); eşikler 40/60/80/100 bit; etikette bit değeri gösteriliyor | content #2, geo G1 |
| Improve title, meta tags and structured data | Yeni title (59 kr) ve description (157 kr); canonical/og:url `…/`; og:image boyut/alt, og:site_name; tek `@graph`: WebSite, WebPage, ImageObject, WebApplication (SecurityApplication, TRY), Organization, Person, FAQPage, SoftwareSourceCode; favicon `sizes` | onpage #1 #2 #8, schema S1–S10, S14, technical (favicon, canonical) |
| Align password advice with NIST and add how-it-works section | SSS 19 soruya çıktı: yanlışlar düzeltildi, yinelenen soru birleştirildi, 4 yeni soru eklendi. İçerik blokları yeniden yazıldı (parola öbeği, rastgelelik, 2FA/passkey), "Nasıl Çalışır?" bölümü, araç havuzlarından hesaplanan entropi tablosu, "Son güncelleme" ve kaynak satırı, hero metni | content #1 #4 #5 #7 #8 #9 #10 #11, onpage #3 #4 #6, geo G1 G2 G4 G5, agentic A3 |
| Fix image dimensions, mobile layout and checkbox labels | Görsellerin gerçek yükseklikleri (CLS); 375 px'te taşan üç sütun; onay kutusu erişilebilir adı (label-in-name); logo boyutu ve `fetchpriority` | images (boyut), visual (taşma, `<br>`), agentic A2 |
| Add about and privacy pages, update sitemap | `/hakkinda/`, `/gizlilik/` (AboutPage/WebPage şeması), footer bağlantıları, site haritası 3 URL + `lastmod`, `priority` kaldırıldı | content #3 #6, onpage #5, sitemap |
| Add llms.txt and serve text files as UTF-8 | `static/llms.txt`, `web.config` içinde `.txt` için `charset=utf-8` | geo/agentic llms.txt, A8 |

Doğrulama: `svelte-check` 0 hata. `npm run build` 4 HTML üretiyor (`/`, `/hakkinda/`, `/gizlilik/`, 404). Skill'in `validate-schema` kancası hata vermedi, tüm `@id` referansları çözülüyor. Tarayıcıda konsol hatası yok. Ana sayfanın kelime sayısı 850'den 1636'ya çıktı.

## Açık Kalan Konular

Repo dışı (sunucu/Cloudflare) ya da karar gerektiren maddeler için `ACTION-PLAN.md` dosyasına bakın.

## Veri Boşlukları
- PageSpeed Insights anahtarsız 429 verdi. CrUX/GSC erişimi yok. LCP/INP/CLS sayısal ölçülemedi, kaynak koddan ve ağ zaman çizelgesinden tahmin edildi.
- Web araması ABD merkezli döndü; google.com.tr SERP, PAA ve AI Overview doğrudan görülemedi.
- Backlink: yalnızca Common Crawl. Alan "eşik altında" çıktı, doğrulanan bağlantılar sahibin kendi varlıkları.
