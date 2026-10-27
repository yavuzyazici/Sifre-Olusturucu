# GEO / Yapay Zekâ Arama Hazırlığı — sifreolusturucu.com

Denetim tarihi: 2026-10-27 · Hedef: https://www.sifreolusturucu.com/ · Araçlar: `render_page.py` çıktısı (`raw/render.json`), `agentic_check.py`, `curl`, Playwright (CLS), `WebFetch`/`WebSearch` (dolaylı kontrol)

## GEO Hazırlık Skoru: 61/100

| Boyut | Ağırlık | Puan | Kısa gerekçe |
|---|---|---|---|
| Alıntılanabilirlik (citability) | %25 | 52 | Doğrudan cevaplı kısa SSS var; ama içerik "commodity", kaynak/istatistik yok, bazı öneriler güncel rehberlerle çelişiyor, aracın asıl farkı (tarayıcıda CSPRNG, gönderilmez) alıntılanabilir metin olarak yok |
| Yapısal okunabilirlik | %20 | 80 | Temiz H1→H2→H3, 16 soru-biçimli H3, kısa paragraflar, landmark'lar; tablo/liste yok |
| Çoklu ortam | %15 | 55 | Etkileşimli araç güçlü; 6 illüstrasyon (alt metinli); video/diyagram/tablo yok |
| Otorite ve marka sinyalleri | %20 | 30 | Yazar adı + Person JSON-LD var; tarih yok, kaynak/atıf yok, marka adı genel bir terim, Wikipedia/Reddit/YouTube izi bulunamadı, gizlilik/hakkında sayfası yok |
| Teknik erişilebilirlik | %20 | 88 | Önceden render (JS'siz 858 kelime), robots tüm botlara açık, gerçek 404, sitemap, CLS=0; küçük sorun: `Accept` başlığı 406 |

Hesap: 0,25×52 + 0,20×80 + 0,15×55 + 0,20×30 + 0,20×88 = 60,9 → 61. Bu skor claude-seo'nun buluşsal (heuristic) puanıdır; Google'ın iç sinyali değildir (Google, "üçüncü taraf SEO araçları" rehberinde bunu açıkça belirtir). `llms.txt` bu skorda **ağırlık taşımaz**.

Çerçeve (Google AI optimizasyon rehberi): "Üretken yapay zekâ aramasına optimizasyon, arama deneyimine optimizasyondur; yani hâlâ SEO." Aşağıdaki bulgular bu yüzden "AI'ye özel hileler" değil, klasik SEO/E-E-A-T temellerinin AI yüzeylerine uygulanmasıdır.

## Neler iyi

- **İçerik JavaScript'siz erişilebilir.** Ham HTML'de 858 kelime var (`server-rendered: pass`, `is_spa: false`). SSS akordiyonunun 16 cevabı da ham HTML'de; JS çalıştırmayan AI botları (ör. testlerde GPTBot/PerplexityBot) metni görür. Şifre alanı bile `app.html` içindeki satır içi betikle hidrasyondan önce doluyor.
- **Tarama erişimi açık, politika sade.** `robots.txt` = `User-agent: * / Allow: /` + Sitemap. Hiçbir arama veya AI botu engellenmemiş; robots 200 dönüyor. Bilinmeyen URL'ler gerçek 404 (soft-404 yok).
- **Yapı temiz.** Tek H1, mantıklı H2/H3 hiyerarşisi, SSS başlıklarının tamamı gerçek kullanıcı sorgularına benzeyen sorular ("8 Karakterli Şifre Nasıl Oluşturulur?"), `lang="tr"`, canonical (www), tek URL sitemap.
- **Cevaplar doğrudan ve kısa.** SSS cevapları 16–33 kelime, ilk cümlede cevabı veriyor ("Evet, …"). 130–170 kelimelik bloklar zorunlu değil; Google içeriğin AI için parçalanmasını gerektirmediğini söylüyor.
- **Etkileşimli araç + açık kaynak.** Araç, sayfadaki asıl "özgün" öğe; GitHub deposuna footer'dan ve JSON-LD `sameAs` ile bağlantı var; yazar adı hem `<meta name="author">` hem Person JSON-LD hem footer'da.
- **Teknik taban sağlam.** CLS = 0 (Playwright, mobil 375 px ve masaüstü 1366 px, `layout-shift` gözlemcisi); `FAQPage` JSON-LD ile görünür SSS aynı kaynaktan (`faq.ts`) üretildiği için tutarlı.

## AI Tarayıcı Erişim Durumu

Her satır yalnızca kendi yönettiği yetenek için raporlanmıştır. `robots.txt` tek grup (`*`) içerdiği için tüm token'lar bu gruba düşer (`agentic_check.py` → `robots-ai-groups: info`).

**Arama / alıntılanabilirlik (citability)**

| Token | Yönettiği yetenek | Durum |
|---|---|---|
| Googlebot | Google Arama + AI Overviews + AI Mode uygunluğu | İzinli (`*` → `Allow: /`) |
| OAI-SearchBot | ChatGPT Search'te alıntılanabilirlik | İzinli |
| Claude-SearchBot | Claude arama özelliklerinde alıntılanabilirlik | İzinli |
| PerplexityBot | Perplexity arama dizini | İzinli |
| Applebot | Siri/Spotlight/Safari keşfi | İzinli |

**Model eğitimi (yalnızca eğitim; arama görünürlüğüyle ilgisi yok)**

| Token | Yönettiği yetenek | Durum |
|---|---|---|
| GPTBot | OpenAI model eğitimi | İzinli (örtük) |
| ClaudeBot | Anthropic model eğitimi | İzinli (örtük) |
| CCBot | Common Crawl / üçüncü taraf eğitim verisi | İzinli (örtük) |
| Google-Extended | Gemini/Vertex eğitim ve grounding; Search gen-AI özelliklerinin arkasındaki modellerin eğitimi (Google Arama/AIO dahil olmayı **etkilemez**) | İzinli (örtük) |
| Applebot-Extended | Apple Intelligence eğitim opt-out sinyali (Siri/Spotlight'ı etkilemez) | İzinli (örtük) |

**Kullanıcı tetiklemeli getirmeler:** ChatGPT-User (OpenAI: robots "uygulanmayabilir"), Claude-User (robots'u dikkate alır), Perplexity-User ve Google-Agent (genelde robots'u yok sayar). robots.txt'te kısıtlama yok; zaten korunması gereken özel yol da yok (tek statik sayfa, hesap yok).

**Not (dürüstlük):** Cloudflare ön tarafta. 6 adet tek seferlik `GET /` isteğiyle (GPTBot, OAI-SearchBot, ClaudeBot, Claude-SearchBot, PerplexityBot, Googlebot UA dizeleri; resmi `--ua-matrix` çalıştırılmadı) hepsi 200 döndü. Bu, **doğrulanmamış** trafiğe davranıştır; gerçek botların (IP/imza doğrulamalı) geçtiğini kanıtlamaz. Cloudflare panelinde "AI Crawl Control / Block AI bots" ayarını bilinçli seçtiğinizi doğrulayın. Canlı `robots.txt`, depodaki dosyayla birebir aynı; yani Cloudflare'in yönettiği robots.txt (Content-Signal enjekte eden) açık değil.

## llms.txt Durumu

`/llms.txt` → **404** (`/llms-full.txt` de 404). Bu bir kusur değil, isteğe bağlı bir fırsat. Google, Arama için llms.txt'i gerekli görmediğini ve ne zarar ne yarar sağladığını açıkça söylüyor ("Google Search ignores them", Google AI optimizasyon rehberi, not 2026-06-15); büyük AI arama sağlayıcılarından hiçbiri tüketimini doğrulamadı. Lighthouse "Agentic Browsing" kategorisi geçerli bir llms.txt'i sayıyor (laboratuvar kontrolü, Arama sinyali değil). **Uyarı:** Google Arama llms.txt'i yok sayar; alıntı veya sıralama kaldıracı olarak sunmayın. Sıfır maliyetli, ileriye dönük seçenek olarak yayınlanabilir. Hazır içerik aşağıda ("Hazır dosyalar").

## Marka / Varlık (Entity) Analizi

Ölçüm araçları (DataForSEO, SE Ranking) yok; aşağıdakiler **dolaylı** kontrollerdir (WebSearch ABD-merkezli genel arama, Google SERP değildir; "bulunamadı" ≠ "yok").

| Yüzey | Bulgu |
|---|---|
| Web araması ("sifreolusturucu.com", marka + yazar adı, genel Türkçe sorgu) | 3 sorguda sifreolusturucu.com veya yazar adı hiçbir sonuçta çıkmadı; sonuçlarda rakip araçlar var (hemenhesap.com, codaone.ai, poyo.ai, coddy.tech, Proton Pass) |
| Wikipedia / Wikidata | Bulunamadı (beklenen: küçük bağımsız proje) |
| Reddit / YouTube | Bulunamadı (ölçülmedi; ChatGPT/Perplexity alıntılarında bu yüzeyler güçlü korelasyon gösteriyor — üçüncü taraf bulgusu, Ahrefs 2025-12) |
| LinkedIn | Yazarın profili var (`linkedin.com/in/yavuz-yazici/`, yazarın sitesinden); proje sayfası yok; JSON-LD'de kullanılmıyor |
| GitHub | `yavuzyazici/Sifre-Olusturucu`: 7 yıldız, 0 fork, 27 commit, son push 2026-09-06, açıklama/homepage/topics dolu; **lisans yok** (`license: null`) |
| Common Crawl (cc-main-2026-jan-feb-mar) | Taranmış, ama sıralama eşiğinin altında ("küçük/yeni") |

Marka adı ("Şifre Oluşturucu") genel bir arama terimiyle aynı; varlığı ayırt etmek için `sameAs`, yazar profili ve tutarlı adlandırma kritik. Backlink detayları için `backlinks.md`.

## Platform Hazırlığı (nitel; araçla ölçülmedi)

| Platform | Değerlendirme |
|---|---|
| Google AI Overviews | Teknik uygunluk iyi (taranabilir, snippet'e açık: `robots` index/follow, `nosnippet` yok). Dizinde olma/görünürlük GSC'siz doğrulanamadı. AIO, klasik sıralamayla yüksek korelasyonlu; "şifre oluşturucu" çok rekabetçi bir araç sorgusu |
| Google AI Mode | Daha geniş havuz; tazelik ve varlık otoritesi önemli → tarih ve varlık sinyali eksikleri doğrudan etkiler |
| ChatGPT Search | OAI-SearchBot izinli. Rehber/bilgi sorgularında Wikipedia/Reddit/otorite kaynakları baskın; bu sitenin gerçekçi alanı "online şifre oluşturucu" araç sorguları |
| Perplexity | PerplexityBot izinli; topluluk doğrulaması (Reddit vb.) yok |
| Bing Copilot | Bing dizini + IndexNow; Bing Webmaster doğrulaması bu denetimde bilinmiyor |

## Bulgular

### G1 — Güvenlik tavsiyeleri güncel rehberlerle çelişiyor ve yanıltıcı örnekler içeriyor
**Önem: High** (güvenlik tavsiyesi sayfasında güven/E-E-A-T riski; AI sistemleri çelişkili kaynağı alıntılamaktan kaçınır)

Kanıt (sayfa metni + kaynak kod):
- SSS "Güvenli Bir Şifre Nasıl Oluşturulur?": "Şifrenizi sık sık değiştirin". NIST SP 800-63B-4 §3.1.1.2: doğrulayıcılar (servisler) "SHALL NOT require subscribers to change passwords periodically"; yalnızca ele geçirilme kanıtı varsa değiştirme zorunlu. Aynı bölüm "SHALL NOT impose other composition rules" der (zorunlu karakter türü karışımı) ve tek faktörlü parola için en az 15 karakter, çok faktörlü bağlamda en az 8 karakter ister. Sayfa ise "en az 10 karakter" + "büyük/küçük/rakam/sembol içermeli" diyor ve 6 karakterli şifre öğretiyor.
- İçerik bloğu "Karmaşıklık": `"P@ssw0rd123!" … çok daha güvenlidir`. Bu kalıp (leet yer değiştirme + `123!`) saldırı sözlüklerinin ilk denediği kalıptır; örnek olarak da olumlu sunulması yanlış.
- "Anlaşılabilirlik" bloğu: "anlamlı fakat tahmin edilmesi zor kelimeler (örn. BüyükElma3!)" — sayfanın kendi "rastgele karakter" önerisiyle çelişir; doğru kavram: rastgele seçilmiş 5–6 kelimelik parola cümlesi (passphrase).
- "Dünyanın en zor şifresi … imkânsız", "tamamen güvenlidir" gibi mutlak ifadeler.
- Güç göstergesi yalnızca uzunluğa bakıyor (`password.ts → calculateSecurityScore`): 12+ karakter her zaman "Çok güçlü". Yalnızca rakamla 12 karakter = 12×log2(10) ≈ 39,9 bit ama ekranda "Çok güçlü" yazar; sayfa metninde ("Şifre gücü: Çok güçlü") AI'ın alıntılayabileceği bir iddia.
- "En kötü 10 şifre" listesi kaynaksız ve tarihsiz.

Öneri: İfadeleri düzeltin, mutlak iddiaları kaldırın, sık değiştirme önerisini "yalnızca ihlal şüphesi varsa" yapın, güç etiketini entropiye (uzunluk × log2(havuz)) bağlayın ve kaynak ekleyin (NIST SP 800-63B-4; OWASP Authentication Cheat Sheet). Hazır metinler "Hazır içerik" bölümünde.
Dosyalar: `src/lib/data/faq.ts`, `src/lib/data/sections.ts`, `src/lib/password.ts` (`calculateSecurityScore`), `src/lib/components/PasswordGenerator.svelte`, `src/app.html` (açılış betiğindeki `score` kopyası — ikisini birlikte güncelleyin).

### G2 — Aracın asıl farkı (tarayıcıda CSPRNG, gönderilmez, açık kaynak) alıntılanabilir metin olarak yok
**Önem: High** (en yüksek etkili "özgün içerik" fırsatı)

Kanıt: "Tarayıcında üretilir, hiçbir yere gönderilmez" ifadesi yalnızca `hero-badge` içinde. `trafilatura` tabanlı `extracted_text` (boilerplate'i atılmış metin) bu rozeti **içermiyor** (ham HTML'de 1 kez geçiyor, çıkarılmış metinde 0). Yani içerik çıkarıcılar bu iddiayı düşürüyor. SSS'deki karşılığı genel ("Güvenli şifre oluşturucular … kaydetmez"), bu siteye özgü değil. Oysa kodda doğrulanabilir somut gerçekler var: `crypto.getRandomValues`, modülo sapmasını önleyen reddetme örneklemesi, 90 karakterlik havuz (26+26+10+28), varsayılan 18 karakter ≈ 116,9 bit, tercihlerin `localStorage`'da tutulması, parolanın saklanmaması. Google'ın "özgün, commodity olmayan, birinci elden içerik" ölçütüne en uygun malzeme bu.

Öneri: Araca yakın (sayfanın ilk %30'unda, sunucu tarafında render edilen) bir "Bu şifre oluşturucu nasıl çalışır?" bloğu + entropi tablosu ekleyin (aşağıda hazır). Rozet yerine/yanında bunu düz paragraf olarak yazın.
Dosyalar: `src/routes/+page.svelte` (araçtan hemen sonra yeni `<section>`), metin için `src/lib/data/sections.ts` veya yeni `src/lib/data/howItWorks.ts`.

### G3 — Gizlilik beyanı kesin ama üçüncü taraf betikler ve şeffaflık sayfası yok
**Önem: Medium**

Kanıt: Sayfa Google Analytics (gtag, `G-R7H1YBH557`) ve Cloudflare Web Analytics işaretçisi (`static.cloudflareinsights.com/beacon.min.js`, Cloudflare tarafından enjekte) yüklüyor; gizlilik/aydınlatma veya "hakkında" sayfası yok. Kodda parolanın bu betiklere iletildiğine dair bir şey yok (parola yalnızca JS durumunda ve panoda), yani "parola hiçbir yere gönderilmez" doğru; ancak "hiçbir yere" ifadesi sayfanın analitik yüklediği gerçeğiyle birlikte okunduğunda kesin görünmeyebilir ve AI sistemleri ya da kullanıcılar bunu sorgulayabilir.
Öneri: Rozeti/paragrafı "Üretilen parola sunucuya gönderilmez ve saklanmaz" biçiminde netleştirin; "Sayfa kullanım istatistikleri için Google Analytics ve Cloudflare Web Analytics kullanır; parola bu araçlara iletilmez" cümlesini ekleyin; kısa bir `/gizlilik` (veya sayfa içi "Gizlilik ve şeffaflık") bölümü açın (KVKK/çerez gereklilikleri hukuki konudur, bu denetimin kapsamı dışında).
Dosyalar: `src/lib/components/PasswordGenerator.svelte` (rozet, satır ~299), `src/routes/+page.svelte`, yeni `src/routes/gizlilik/+page.svelte` (eklenirse `src/routes/sitemap.xml/+server.ts` içindeki `pages` dizisine de ekleyin).

### G4 — Tarih / tazelik sinyali yok
**Önem: Medium**

Kanıt: Sayfada görünür tarih yok, JSON-LD'de `datePublished`/`dateModified` yok, sitemap'te `<lastmod>` yok. Elde yalnızca HTTP `Last-Modified: Sun, 06 Sep 2026 11:32:01 GMT` ve GitHub `pushed_at 2026-09-06` var; footer'daki yıl istemcide güncelleniyor (`SiteFooter.svelte`), bu da gerçek içerik tarihi sayılmaz. (Üçüncü taraf çalışmalar [SE Ranking] AI alıntılarında tazeliği öne çıkarıyor; bu bir Google kuralı değildir.)
Öneri: Gerçek içerik güncelleme tarihini tek bir sabitte tutup (ör. `CONTENT_UPDATED = '2026-09-06'`) sayfada "Son güncelleme", WebPage `dateModified` ve sitemap `lastmod` alanlarında kullanın. Sahte/otomatik tazelik üretmeyin (Google'ın uyarı listesinde); sabiti yalnızca içerik gerçekten değişince elle güncelleyin — derleme tarihine bağlamayın.
Dosyalar: `src/lib/data/structuredData.ts`, `src/routes/+page.svelte`, `src/routes/sitemap.xml/+server.ts`.

### G5 — Kaynak/atıf yok; içerik "commodity" ve tekrarlı
**Önem: Medium**

Kanıt: Sayfada dış kaynak olarak yalnızca üç şifre yöneticisi bağlantısı var (Passbolt, LastPass, Bitwarden); standart/araştırma atfı yok. "En az 10 karakter" 3 kez, "benzersiz" 7 kez tekrar ediyor; SSS cevapları H2/H3 bloklarının kopyası (ör. "Güçlü Bir Şifre İçin Gereklilikler" ≈ "Bir parolayı güçlü yapan nedir?"). Toplam çıkarılmış metin ≈ 686 kelime. Google'ın örneği: "ilk kez ev alanlar için 7 ipucu" (commodity) yerine yaşanmış/özgün içerik. (Not: LastPass'in 2022 ihlalleri sonrası öneri listesini güncel tutmak yerinde olur — bilgi amaçlı.)
Öneri: Tekrarlayan SSS maddelerini birleştirin/azaltın (16 → ~8–10 özgün soru); NIST SP 800-63B-4, OWASP Authentication Cheat Sheet ve şifre yöneticisi seçimi için tarih belirten kaynaklara bağlantı verin; entropi tablosu gibi bu araca özgü veriyi ekleyin.
Dosyalar: `src/lib/data/faq.ts`, `src/lib/data/sections.ts`.

### G6 — Varlık (entity) / şema: parçalı JSON-LD, genel "Organization", yazar profili bağlı değil
**Önem: Medium–Low**

Kanıt (JSON-LD, 4 ayrı blok): `SoftwareApplication` (price "0.00" **USD**, `applicationCategory: Utility`, `url`/`description`/`inLanguage`/`author` yok), `WebPage` (`publisher` ayrı, bağlantısız bir Organization), `Organization` (adı "Şifre Oluşturucu" — gerçek bir kuruluş yok; tek kişilik proje), `FAQPage`. Hiçbirinde `@id` yok; yazar Person'ında `sameAs` yok (yazarın LinkedIn ve GitHub profili var). Google, AI özellikleri için yapılandırılmış veriye özel yatırım yapmayı gerekli görmüyor; FAQ zengin sonucu da artık yalnızca bazı otorite sitelerine açık — bu yüzden bu bir düzeltme önceliği değil, tutarlılık iyileştirmesi.
Öneri: Tek `@graph` altında `@id` ile bağlı düğümler (WebSite, WebPage, WebApplication, Person); `Organization` yerine yazarı yayıncı yapın; Person'a `sameAs` ekleyin; `priceCurrency` "TRY" ve `isAccessibleForFree: true`; `dateModified` yalnızca gerçekse. Derecelendirme (`aggregateRating`) uydurmayın. Hazır JSON-LD aşağıda.
Dosya: `src/lib/data/structuredData.ts`.

### G7 — robots.txt'te açık AI politikası yok; (isteğe bağlı) Content-Signal
**Önem: Low**

Kanıt: Tek `*` grubu; tüm eğitim ve arama botları örtük olarak izinli. Kötü bir durum değil (ücretsiz, açık bir araç için erişim hedefle uyumlu). `Content-Signal` yok (bu taslak/politika bir tercih beyanıdır; Google bunu işleme aldığını belirtmiyor; etkisi doğrulanmış değil).
Öneri: Eğitim politikası **site sahibinin kararıdır**; iki hazır seçenek aşağıda (A: mevcut durumu açıkça beyan, B: eğitimi reddet). Arama botlarını engellemeyin. `Google-Extended` engeli Google Arama/AIO'yu etkilemez ama Gemini grounding'ini kısabilir; ücretsiz araç için A önerilir.
Dosya: `static/robots.txt`.

### G8 — Çoklu ortam: illüstrasyonlar jenerik, tablo/diyagram yok
**Önem: Low**

Kanıt: 6 `.webp` illüstrasyon (523×326, lazy, alt metinli); alt metinlerde yazım hataları ("internette surf yapıyor.." çift nokta, "Karmaşık Şifreyi Özetleyen Sözlük Tutan bir kadın resmi" anlamsız). Video yok; veri görselleştirmesi yok.
Öneri: Entropi tablosu (HTML `<table>`) ve belki "uzunluğa göre kırılma süresi" yerine dürüstçe "bit entropi" tablosu ekleyin; alt metinleri sadeleştirin.
Dosyalar: `src/lib/data/sections.ts` (alt metinler), yeni tablo bileşeni.

### G9 — Depo düzeyi güven sinyalleri: lisans yok, README görselleri 404
**Önem: Low**

Kanıt: GitHub API `license: null`; depoda `LICENSE` dosyası yok → "açık kaynak" ifadesi hukuken belirsiz (lisanssız kod varsayılan olarak tüm hakları saklıdır). `README.md` ve `README-TR.md`, canlı siteden `…/resimler/ReadmeImage1.jpg` ve `…/resimler/LightShot.jpg` görsellerini çekiyor; ikisi de **404** (`static/resimler/` içinde yok) → GitHub README'sinde kırık görseller (GitHub, sitenin doğruladığımız en güçlü dış bağlantı kaynağı).
Öneri: Seçeceğiniz lisansı (ör. MIT) `LICENSE` olarak ekleyin; README görsellerini depoya (`docs/`) taşıyın ya da kaldırın. Lisans seçimi sahibin kararıdır.
Dosyalar: `LICENSE` (yeni), `README.md`, `README-TR.md`.

### G10 — FAQPage işaretlemesi: görünür içerikle tutarlı (bilgi)
**Önem: Info**

`FAQPage` JSON-LD, görünür SSS ile aynı kaynaktan (16 soru) üretiliyor; tutarlılık iyi. Google bu tür siteler için FAQ zengin sonucu göstermese de zararı yok; AI özellikleri için ek yatırım gerekmez. Değişiklik gerekmez; G5'te SSS azaltılırsa JSON-LD otomatik uyumlu kalır.

## Hazır içerik ve dosyalar

### 1) `static/robots.txt` — Seçenek A (önerilen: mevcut durumu açıkça beyan eder)
Yorumlar bilerek ASCII (IIS `text/plain` charset göndermiyor).
```
# Sifre Olusturucu - https://www.sifreolusturucu.com/
# Arama motorlari ve yapay zeka arama/yanit botlari serbest.
# Content-Signal bir tercih beyanidir (Cloudflare Content Signals Policy, CC0); uygulama garantisi yoktur.

User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /

Sitemap: https://www.sifreolusturucu.com/sitemap.xml
```

### 1b) `static/robots.txt` — Seçenek B (yalnızca eğitimi reddetmek isterseniz)
Arama ve yanıt botları (OAI-SearchBot, Claude-SearchBot, PerplexityBot, Googlebot, Applebot) açık kalır; eğitim token'ları kapatılır. Her adlandırılmış grup `*` grubunu devre dışı bıraktığı için Content-Signal her grupta tekrarlanır.
```
# Sifre Olusturucu - https://www.sifreolusturucu.com/
User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /

User-agent: GPTBot
User-agent: ClaudeBot
User-agent: CCBot
User-agent: Google-Extended
User-agent: Applebot-Extended
Content-Signal: search=yes, ai-input=yes, ai-train=no
Disallow: /

Sitemap: https://www.sifreolusturucu.com/sitemap.xml
```
Uyarı: Bu bir iş kararıdır; Google Arama/AIO'yu etkilemez. Google-Extended'ı engellemek Gemini grounding kullanımını da kısabilir.

### 2) `static/llms.txt` (isteğe bağlı; Google Arama yok sayar, hiçbir büyük AI sağlayıcının tükettiği doğrulanmadı)
```markdown
# Şifre Oluşturucu

> Şifre Oluşturucu, ücretsiz ve hesap gerektirmeyen Türkçe bir çevrimiçi parola üretme aracıdır. Parolalar kullanıcının tarayıcısında, `crypto.getRandomValues` ile üretilir; üretilen parola sunucuya gönderilmez ve saklanmaz. Uzunluk (1–50 karakter) ve karakter türleri (büyük harf, küçük harf, rakam, sembol) seçilebilir.

Site tek sayfadan oluşur: parola üretici, güçlü parola ölçütleri ve sıkça sorulan sorular aynı sayfadadır. Kaynak kodu GitHub'da herkese açıktır.

## Sayfalar

- [Şifre Oluşturucu (ana sayfa ve araç)](https://www.sifreolusturucu.com/): Parola üretici, güçlü parola ölçütleri ve sıkça sorulan sorular.

## Temel bilgiler

- Karakter havuzu: 26 büyük harf, 26 küçük harf, 10 rakam ve 28 sembol (`!@#$%^&*()_+~`|}{[]:;?><,./-`); dört tür de seçiliyken havuz 90 karakterdir.
- Varsayılan uzunluk 18 karakterdir; bu durumda parola yaklaşık 116,9 bit entropi taşır (18 × log2(90)).
- Parola yalnızca tarayıcıda üretilir. Uzunluk ve karakter türü tercihleri tarayıcının `localStorage` alanında tutulur; parolanın kendisi tutulmaz.

## Kaynaklar

- [Kaynak kodu (GitHub)](https://github.com/yavuzyazici/Sifre-Olusturucu): Uygulamanın SvelteKit ile yazılmış kaynak kodu.
- [Geliştirici: Yavuz Selim Yazıcı](https://www.yavuzyazici.com): Geliştiricinin kişisel sitesi.
- [Site haritası](https://www.sifreolusturucu.com/sitemap.xml): Sitedeki indekslenebilir sayfaların listesi.
```
Not: Dosyayı UTF-8 kaydedin ve IIS'in `charset` göndermesi için `static/web.config` → `<staticContent>` içine şunu ekleyin (aksi halde `text/plain` charset'siz gider ve bazı istemciler Türkçe karakterleri bozuk okur):
```xml
<remove fileExtension=".txt" />
<mimeMap fileExtension=".txt" mimeType="text/plain; charset=utf-8" />
```
Doğrulama: `curl -sI https://www.sifreolusturucu.com/llms.txt` → `200`, `Content-Type: text/plain; charset=utf-8`; `agentic_check.py` → `llms-txt: pass`.

### 3) "Bu şifre oluşturucu nasıl çalışır?" bloğu (araçtan hemen sonra, sunucuda render edilsin)
```
H2: Bu şifre oluşturucu nasıl çalışır ve güvenli mi?

Şifreler sunucuda değil, tarayıcınızda üretilir. Araç, tarayıcının kriptografik rastgele sayı üretecini (crypto.getRandomValues) kullanır ve havuzdaki her karakteri eşit olasılıkla seçer; modülo sapmasını önlemek için aralık dışında kalan değerler atılır. Üretilen şifre sunucuya gönderilmez ve saklanmaz; yalnızca uzunluk ve karakter türü tercihleriniz tarayıcınızın localStorage alanında tutulur. Dört karakter türü de seçiliyken havuz 90 karakterdir (26 büyük harf, 26 küçük harf, 10 rakam, 28 sembol); varsayılan 18 karakterlik bir şifre yaklaşık 116,9 bit entropi taşır. Sayfa kullanım istatistikleri için Google Analytics ve Cloudflare Web Analytics kullanır; üretilen şifre bu araçlara iletilmez. Kaynak kodu GitHub'da incelenebilir.

H3: Uzunluğa göre entropi (bit) — her karakter havuzdan eşit olasılıkla seçildiğinde
| Uzunluk | Harf + rakam (62) | Tüm türler (90) |
| 8       | 47,6              | 51,9            |
| 12      | 71,5              | 77,9            |
| 16      | 95,3              | 103,9           |
| 18      | 107,2             | 116,9           |
| 24      | 142,9             | 155,8           |
Yalnızca rakamlardan oluşan 12 karakterlik bir şifre ise yaklaşık 39,9 bittir: uzunluk tek başına yeterli değildir, karakter havuzu da önemlidir.
Son güncelleme: <gerçek tarih>.
```
(Tüm sayılar `password.ts` sabitlerinden hesaplanmıştır: entropi = uzunluk × log2(havuz).)

### 4) Düzeltilmiş SSS / içerik metinleri (örnekler)
- `faq.ts` → "Güvenli Bir Şifre Nasıl Oluşturulur?": "Güvenli bir şifre uzun, rastgele ve yalnızca o hesaba özgü olmalıdır. Güncel NIST SP 800-63B-4 rehberi, servislerin şifreyi düzenli aralıklarla değiştirmeyi dayatmamasını, yalnızca ele geçirilme şüphesinde değişim istemesini söyler; tek faktörlü girişlerde en az 15 karakter önerir. Şifrelerinizi bir şifre yöneticisinde saklayın ve mümkünse iki adımlı doğrulamayı açın."
- `faq.ts` → "6 Karakterli Şifre Nasıl Oluşturulur?": "6 karakterli bir şifre günümüzde zayıf kabul edilir: büyük/küçük harf ve rakamlarla bile yalnızca yaklaşık 35,7 bit (6 × log2(62)) entropi sağlar. Araçta kaydırıcıyı 12–16 karakter veya üzerine getirmenizi öneririz."
- `faq.ts` → "Dünyanın En Zor Şifresi Nedir?": "Tek bir 'en zor şifre' yoktur; güç, uzunluğa ve karakterlerin gerçekten rastgele seçilmesine bağlıdır. Örneğin tüm karakter türleriyle üretilmiş 16 karakterlik rastgele bir şifre yaklaşık 103,9 bit entropi taşır."
- `faq.ts` → "Şifre Oluşturucumuzu Kullanmak Güvenli mi?": "Şifre tarayıcınızda üretilir; sunucuya gönderilmez ve saklanmaz. Kaynak kodu GitHub'da incelenebilir. Yine de şifreyi güvenilir bir cihazda üretin ve bir şifre yöneticisinde saklayın."
- `sections.ts` → "Karmaşıklık" bloğu: `"P@ssw0rd123!"` örneğini kaldırın; yerine "P@ssw0rd gibi harf yerine sembol koyma kalıpları saldırı sözlüklerinde bulunur; rastgele üretilmiş bir şifre bu kalıplara dayanmaz" yazın.
- `sections.ts` → "Anlaşılabilirlik" bloğu: `BüyükElma3!` örneğini kaldırın; "hatırlanması gereken şifreler (ör. şifre yöneticisinin ana parolası) için birbirinden bağımsız, rastgele seçilmiş 5–6 kelimelik bir parola cümlesi kullanın" önerin.

### 5) Birleştirilmiş JSON-LD (öneri; `structuredData.ts` içindeki `structuredDataTags()` bu yapıyı üretmeli)
`dateModified` yalnızca gerçek içerik değişikliği tarihiyle doldurulmalıdır; `<yazarın LinkedIn adresi>` yer tutucusunu gerçek profil bağlantısıyla değiştirin (yazarın sitesinde `linkedin.com/in/yavuz-yazici/` görünüyor; sahibinin onayıyla kullanın).
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.sifreolusturucu.com/#website",
      "url": "https://www.sifreolusturucu.com/",
      "name": "Şifre Oluşturucu",
      "inLanguage": "tr-TR",
      "publisher": { "@id": "https://www.sifreolusturucu.com/#author" }
    },
    {
      "@type": "WebPage",
      "@id": "https://www.sifreolusturucu.com/#webpage",
      "url": "https://www.sifreolusturucu.com/",
      "name": "Şifre Oluşturucu, Güvenli ve Güvenilir Parola Oluştur",
      "inLanguage": "tr-TR",
      "isPartOf": { "@id": "https://www.sifreolusturucu.com/#website" },
      "about": { "@id": "https://www.sifreolusturucu.com/#app" },
      "author": { "@id": "https://www.sifreolusturucu.com/#author" },
      "dateModified": "2026-09-06"
    },
    {
      "@type": "WebApplication",
      "@id": "https://www.sifreolusturucu.com/#app",
      "name": "Şifre Oluşturucu",
      "url": "https://www.sifreolusturucu.com/",
      "description": "Tarayıcıda çalışan, ücretsiz ve hesap gerektirmeyen parola üretici. Parola sunucuya gönderilmez.",
      "applicationCategory": "SecurityApplication",
      "operatingSystem": "Tüm modern tarayıcılar",
      "browserRequirements": "JavaScript gerekir",
      "inLanguage": "tr-TR",
      "isAccessibleForFree": true,
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "TRY" },
      "author": { "@id": "https://www.sifreolusturucu.com/#author" },
      "sameAs": ["https://github.com/yavuzyazici/Sifre-Olusturucu"]
    },
    {
      "@type": "Person",
      "@id": "https://www.sifreolusturucu.com/#author",
      "name": "Yavuz Selim Yazıcı",
      "url": "https://www.yavuzyazici.com",
      "sameAs": [
        "https://github.com/yavuzyazici",
        "<yazarın LinkedIn adresi>"
      ]
    }
  ]
}
```
`FAQPage` bloğu ayrı kalabilir (mevcut üretim kodu değişmez).

## En Yüksek Etkili 5 Değişiklik

| # | Değişiklik | Efor | Dosya |
|---|---|---|---|
| 1 | "Nasıl çalışır ve güvenli mi?" bloğu + entropi tablosu (özgün, alıntılanabilir, araçtan hemen sonra) — G2 | Düşük (1–2 saat) | `src/routes/+page.svelte`, `src/lib/data/` |
| 2 | Yanıltıcı/eski tavsiyeleri düzelt, güç etiketini entropiye bağla — G1 | Düşük–Orta | `faq.ts`, `sections.ts`, `password.ts`, `app.html` |
| 3 | Görünür "Son güncelleme" + `dateModified` + sitemap `lastmod` + NIST/OWASP atıfları — G4, G5 | Düşük | `structuredData.ts`, `+page.svelte`, `sitemap.xml/+server.ts` |
| 4 | Varlık netliği: birleşik JSON-LD, yazar `sameAs`, LICENSE, gizlilik/şeffaflık bölümü — G3, G6, G9 | Düşük–Orta | `structuredData.ts`, `LICENSE`, `routes/gizlilik/` |
| 5 | robots.txt'e açık politika (Seçenek A) + isteğe bağlı llms.txt — G7 | Çok düşük | `static/robots.txt`, `static/llms.txt`, `static/web.config` |

## Ölçüm sınırları

- PSI/Lighthouse bu bölümde kullanılmadı (ayrıntı `agentic.md`). DataForSEO/SE Ranking yok → platform skoru verilmedi, marka-bahsetme analizi dolaylı.
- Google Search Console erişimi yok → dizinde olma ve AI özelliklerine uygunluk doğrulanmadı.
- Üçüncü taraf istatistikleri (tazelik, marka-korelasyon) bu raporda doğrulanmamış vendor/araştırma bulgusudur; Google'ın kuralı değildir.
- Çıkarılmış metin Windows konsolunda bozuk görünebilir; dosyalar UTF-8'dir ve sayfa gerçekte doğru kodlanmıştır.
