# Backlink Profili — sifreolusturucu.com

Denetim tarihi: 2026-10-27 · Hedef: https://www.sifreolusturucu.com/ · Kademe: **Tier 0** (`backlinks_auth.py --check`: yalnızca Common Crawl + doğrulama tarayıcısı; Moz, Bing Webmaster, Keywords Everywhere, DataForSEO yapılandırılmamış)

## Backlink Sağlık Skoru: DEĞERLENDİRİLEMEDİ — INSUFFICIENT DATA (0/7 faktör puanlandı)

İstenen "0–100 skor" bilerek **verilmedi**. `seo-backlinks` becerisinin kuralı: tek kaynak Common Crawl olduğunda hiçbir sayısal skor (yaklaşık/tahmini dahil) üretilmez; sayı yanıltıcı olur ("zayıf sağlık" izlenimi verir, oysa yalnızca veri yok). Doğrulayıcı (`validate_backlink_report.py`) `status: REVIEW`, **0 hata**, 1 uyarı (karşılıklı bağlantı), 1 bilgi (CC eşiği) döndürdü; skor alanı yok.

| Faktör | Ağırlık | Durum | Kaynak |
|---|---|---|---|
| Referring domain sayısı | %20 | Not Assessed | Moz/DataForSEO gerekir |
| Alan kalitesi dağılımı | %20 | Not Assessed | Moz/DataForSEO gerekir |
| Anchor doğallığı | %15 | Not Assessed (yalnızca 3 doğrulanmış bağlantı, istatistiksel anlamı yok) | — |
| Toksik bağlantı oranı | %20 | Not Assessed | Moz spam / DataForSEO gerekir |
| Bağlantı hızı/trend | %10 | Not Assessed | Yalnızca DataForSEO |
| Follow/nofollow oranı | %5 | Not Assessed (yalnızca 3 bilinen bağlantı) | — |
| Coğrafi uygunluk | %10 | Not Assessed | DataForSEO/Bing |

## Veri kaynakları ve güven

| Kaynak | Durum | Güven |
|---|---|---|
| Common Crawl alan grafiği (`cc-main-2026-jan-feb-mar`) | Çalıştı | 0,50 (yalnızca alan düzeyinde sıra/varlık; referring-domain sayısı vermez) |
| Doğrulama tarayıcısı (`verify_backlinks.py`) | Çalıştı (3 aday bağlantı) | 0,95 |
| Moz API / Bing Webmaster / Keywords Everywhere | Yapılandırılmamış | — |
| DataForSEO | Yok | — |
| WebSearch (dolaylı bahsetme kontrolü) | ABD-merkezli genel arama; Google dizini değildir | Düşük, yalnızca ipucu |

## 1. Profil Genel Bakışı

**Common Crawl (domain düzeyi, güven 0,50):** `sifreolusturucu.com` — `in_crawl: true`, `in_rankings: false`, PageRank / harmonic centrality **yok**. Yorum: "taranmış ama sıralama eşiğinin altında (küçük/yeni)". Bu, "otoritesi yok" demek değildir; yalnızca Common Crawl'ın sıralanan host grafiğine girmeyecek kadar küçük bir iz demek.

Bağlam (aynı araç, aynı sürüm): yazarın sitesi `yavuzyazici.com` Common Crawl'da **hiç bulunamadı** (en önemli takip edilebilir bağlantı kaynağı bu grafikte görünmüyor); rakip bir Türkçe araç olan `hemenhesap.com` da "taranmış, eşiğin altında". Yani bu niş, bu veri kaynağıyla ayırt edilemiyor; Moz/Bing/GSC verisi olmadan karşılaştırma yapılamaz.

## 2. Doğrulanmış gelen bağlantılar (doğrulama tarayıcısı, güven 0,95)

Aday kaynaklar yazarın bildiği/sahip olduğu sayfalardır; **keşfedilmiş bir backlink listesi değildir** (ücretsiz kademede böyle bir liste yok).

| Kaynak sayfa | Durum | HTTP | Anchor | rel |
|---|---|---|---|---|
| https://www.yavuzyazici.com/ | verified (tam URL eşleşmesi) | 200 | "Live Demo" | noopener noreferrer (**follow**) |
| https://github.com/yavuzyazici/Sifre-Olusturucu | verified | 200 | "www.sifreolusturucu.com/" | noopener noreferrer **nofollow** |
| https://github.com/yavuzyazici | verified | 200 | "sifreolusturucu.com" | **nofollow** |

Özet: 3/3 doğrulandı, 0 kayıp/taşınmış/`unverifiable_js`. **Doğrulanmış referring domain = 2** (yavuzyazici.com, github.com), ikisi de site sahibinin kendi varlığı; takip edilebilir (follow) tek bağlantı yazarın sitesinden. Üçüncü taraf editoryal bağlantı bu denetimde **doğrulanmadı** (bulunamadı ≠ yok; veri kaynağı yok).

Anchor metinleri: "Live Demo" (genel), alan adı (çıplak/markalı) ×2 → aşırı optimize anchor işareti yok; ancak n=3 olduğundan dağılım yorumu anlamsız.

## Bulgular

### B1 — Backlink profili ölçülemiyor (veri kaynağı yok)
**Önem: Medium (süreç)**
Kanıt: `backlinks_auth.py --check` → Tier 0; Moz/Bing/KE anahtarı yok. Çözüm (ücretsiz, önerilen sıra):
1. **Google Search Console → Bağlantılar raporu** (siteniz doğrulandıysa): en iyi birinci taraf kaynak — dış bağlantılar, en çok bağlantı veren siteler, en çok bağlantı verilen sayfalar, bağlantı metni; dışa aktarılabilir. (Bu denetimde GSC erişimi yoktu.)
2. **Bing Webmaster Tools**: site doğrulaması ile kendi sitenizin gelen bağlantı verisi (`bing_webmaster.py links`); API anahtarı `/seo backlinks setup` ile.
3. **Moz API (ücretsiz katman, ayda 2.500 satır)**: DA/PA, spam skoru, referring domain, anchor (`moz_api.py`).
Bu veriler gelince sağlık skoru en az 4/7 faktör için hesaplanabilir.

### B2 — Bilinen tüm bağlantılar sahibin kendi varlıkları (karşılıklı kalıp; zararsız)
**Önem: Info**
Kanıt: Doğrulayıcı uyarısı: site ↔ `github.com`, `yavuzyazici.com` karşılıklı bağlantı kalıbı (site footer'ında yazar ve GitHub bağlantıları var, onlar da siteye veriyor). Aynı sahip olduğu için manipülasyon değil, doğal portföy/depo bağlantısıdır. Ancak bağımsız üçüncü taraf destek olmadan "otorite" sinyali sınırlı.

### B3 — Tek takip edilebilir kaynak yazar sitesi; GitHub bağlantıları nofollow
**Önem: Low**
Kanıt: GitHub otomatik `nofollow` ekliyor (2 bağlantı); `yavuzyazici.com` bağlantısı `follow`. Kırılganlık: bu tek sayfa taşınırsa/kalırsa görünür bağlantı kaybı yaşanır. Bu bir "sorun" değil, bağımlılık bilgisidir.

### B4 — GitHub README'de kırık görseller; lisans yok (en görünür bağlantı sayfası)
**Önem: Low**
Kanıt: `README.md` ve `README-TR.md`, `…/resimler/ReadmeImage1.jpg` ve `…/resimler/LightShot.jpg` dosyalarını canlı siteden çekiyor; ikisi de **404** (`static/resimler/` içinde yok). GitHub API: `license: null`, 7 yıldız, 0 fork, son push 2026-09-06; konular (topics) ve `homepage` alanı dolu (iyi). README, sitenin doğrulanan en belirgin üçüncü taraf barındırmalı bağlantısıdır; kırık görseller güveni zedeler.
Öneri: Görselleri depoya (`docs/`) taşıyıp göreli yolla verin ya da kaldırın; `LICENSE` ekleyin (lisans seçimi sahibin kararı, örn. MIT). README-TR'daki bağlantılar apex (`https://sifreolusturucu.com/…`) — www'ye 301 ile gidiyor; doğrudan www'yi (kanonik) kullanın.
Dosyalar: `README.md`, `README-TR.md`, `LICENSE` (yeni).

### B5 — Toksik bağlantı analizi yapılamadı; disavow önerilmez
**Önem: Info**
Kanıt: Bilinen 3 bağlantı güvenilir ve kendi sahipliğinde. Moz spam/DataForSEO verisi olmadığından toksik oran **Not Assessed**. Bu denetimde bilinen hiçbir zararlı bağlantı yok; veri olmadan disavow dosyası hazırlamak risklidir ve önerilmez.

### B6 — Dolaylı marka bahsetme kontrolü: bulunamadı (ipucu)
**Önem: Info**
Kanıt: `"sifreolusturucu.com"`, marka + yazar adı ve genel Türkçe sorgu için 3 WebSearch çağrısında, sonuçlarda sifreolusturucu.com veya yazar yer almadı (çıkanlar: hemenhesap.com, codaone.ai, poyo.ai, coddy.tech, Proton Pass, tamindir.com rehberleri). Araç ABD-merkezli genel arama; Google SERP'i değil. Yorum: marka/bahsetme izi zayıf olabilir; kesin değil. Atıf ve marka sinyallerinin AI görünürlüğüne etkisi `geo.md` içinde.

## Bağlantı Fırsatları (organik, hızlı sonuç vaat etmez)

Satın alınan bağlantılar, toplu dizin gönderimi ve PBN/karşılıklı bağlantı takasları önerilmez (toksik desenler).

1. **Teknik yazı (en yüksek potansiyel):** "Tarayıcıda `crypto.getRandomValues` ile modulo sapmasız parola üretimi" gibi, kodunuzdaki gerçek bir ayrıntıdan (`password.ts` reddetme örneklemesi) çıkan bir yazı; kendi sitenizde/blogunuzda veya dev.to/Medium türü yerlerde yayımlanıp depoya ve araca bağlanır. Özgün içerik, hem bağlantı hem GEO için güçlü.
2. **Topluluklar:** Geliştirici toplulukları (ör. r/webdev, Show HN, Türkçe yazılım toplulukları) için araç paylaşımı — yalnızca topluluk kurallarına uygun ve gerçek katkı sağlayan paylaşım.
3. **Yazarın profilleri:** LinkedIn profilinin "Öne çıkan/Projeler" bölümüne araç; GitHub profil README'sine proje bağlantısı (zaten var, nofollow); yazarın kendi sitesindeki bağlantının anchor'ını daha betimleyici yapmak (örn. "Şifre Oluşturucu — Türkçe parola üretici") — doğal ve markalı.
4. **İşveren/ekip (yalnızca gerçekten ilgili ve onaylıysa):** Yazarın çalıştığı şirketin (Atak Domain) blog/ekip sayfalarında yan proje olarak anılma.
5. **Editoryal rehberlere kaynak olma:** "Güçlü parola nasıl oluşturulur" tarzı Türkçe rehberlerin (arama sonuçlarında çıkan tamindir.com gibi yayınlar örnek türdür) editörlerine, özgün entropi tablosu/yöntem açıklaması gibi gerçek bir değer sunarak bağlantı önermek. Garanti yok; sayfada önce `geo.md` G2 önerisinin (özgün "nasıl çalışır" bloğu) uygulanması bunu mümkün kılar.
6. **Rakip boşluk analizi:** Moz veya DataForSEO verisi olmadan yapılamaz (Not Assessed). Bing `compare` yalnızca her iki mülk de aynı hesapta doğrulanmışsa kullanılabilir.

## Pre-Delivery Review (kontrol listesi)

- Şema iddiaları: `parse_html.py` 4 JSON-LD bloğunun hepsinde `@type` döndürdü (`@graph` yok) — şema "bozuk" iddiası yok.
- "link_removed" bulgusu yok; JS-render sayfa sorunu yok (GitHub ve yazar sayfaları sunucu HTML'inde bağlantıyı içeriyordu).
- H1: tek H1 "Şifre Oluşturucu"; `h1_suspicious` yok.
- Karşılıklı bağlantı: işaretlendi (B2).
- Sağlık skoru: 0/7 faktör → INSUFFICIENT DATA (sayı yok); `source: not-assessed` bulguları sayı taşımıyor (doğrulayıcı geçti).
- Her metrik kaynak etiketli: CC (0,50), Verify (0,95).
- Dosyadaki referring-domain sayısı (2 doğrulanmış alan, 3 bağlantı) doğrulanmış liste ile tutarlı.

Not: Ücretsiz kaynaklar yalnızca anlık görüntü verir; yeni/kayıp bağlantı takibi (link velocity) DataForSEO gerektirir. İsterseniz profesyonel PDF rapor için `/seo google report` kullanılabilir.
