# Ajan Hazırlığı (Agentic Browsing) — sifreolusturucu.com

Denetim tarihi: 2026-10-27 · Hedef: https://www.sifreolusturucu.com/ · Araçlar: `agentic_check.py`, `agent_ux_check.py`, `lighthouse_agentic.py`, Playwright (CLS + etkileşim sondası), `curl`
Vendor gerçekleri `vendor-matrix.md` / referanslardaki 2026-09-23 tarihli kontrole dayanır (60 günden eski değil).

## Skor: 84/100 (yerel bileşik; resmi bir skor değil)

| Parça | Değer | Not |
|---|---|---|
| **Lighthouse Agentic Browsing** | **Ölçülemedi (X/N yok)** | PSI iki çağrıda da HTTP 429 (günlük anonim kota aşıldı: mobil + masaüstü). API anahtarı yok. Boşluk aşağıda |
| **Agent-UX buluşsal puanı** | **92/100** (`complete`) | Erişilebilirlik ağacı: 420 düğüm, 33 etkileşimli, 20 `button`, 8 `link`, **adsız etkileşimli öğe = 0**, `div onclick` = 0. Tek ceza: "2 input without label[for]" (−8), gerçek isim hatası değil |
| P0 başarısızlığı | **0** (3 ölçüldü, 1 test edilmedi) | `server-rendered` pass, `robots-reachable` pass, `robots-ai-groups` info; CLS = 0 (yerel ölçüm); WAF davranışı resmi olarak test edilmedi |

Bileşik formül (şeffaflık için): erişim/politika/SSR/404/CLS 100 × %35 + Agent-UX 92 × %35 + durum kararlılığı 60 × %15 + keşif katmanı (llms.txt/Markdown yok, `Accept` 406) 50 × %15 = 83,7 → 84. Agent-UX puanı Lighthouse kesri ile karıştırılmamalıdır; Lighthouse sonucu `X/N` olarak raporlanır, yüzdeye çevrilmez.

Özet cümle: Siteyi bir ajanın **okuması** ve **kullanması** büyük ölçüde sorunsuz (önceden render, anlamsal öğeler, adlı kontroller, sıfır CLS); ajanı en çok sınırlayan şey, "Yeni şifre oluştur" sonrası şifre alanının ~0,6 saniye boyunca karışık değer taşıması ve birkaç küçük etiket/rol uyumsuzluğudur.

## Neler iyi

- **Önceden render (P0):** JS'siz 858 kelime; JS kabuğu işareti yok. SSS cevapları varsayılan açık (`FaqAccordion.svelte`), `h3 > button` + `aria-expanded` + `aria-controls` doğru kullanılmış.
- **Gerçek etkileşimli öğeler:** 20 `<button>`, 8 `<a href>`, `<input type=range|checkbox>`; ikon düğmelerinin hepsinde `aria-label` (Yeni şifre oluştur, Şifreyi kopyala, uzunluğu azalt/artır); dekoratif SVG'ler `aria-hidden`.
- **Landmark'lar:** `header`, `main`, 4 `section`, `footer` (7). Bildirim `role="status"` + `aria-live="polite"`, güç etiketi `aria-live="polite"`.
- **CLS = 0** (Playwright `layout-shift` gözlemcisi; mobil 375×812 ve masaüstü 1366×768, `networkidle` sonrası 2,5 sn; shift sayısı 0). Lighthouse'un sayacağı CLS ≤ 0,1 kriteri bu ölçümle karşılanıyor görünüyor (resmi Lighthouse sonucu değil).
- **Erişim politikası:** `robots.txt` 200 ve tüm AI/ajan token'larına açık; korunacak özel yol yok; bilinmeyen URL'ler gerçek 404 (`catch_all_200: false`).
- **Gerekmeyen şeyler yok:** WebMCP, `ai-catalog.json`, A2A, UCP, OAuth `.well-known` belgeleri için sitede ilgili bir servis yok → bunların yokluğu kusur değil (`na`).

## Erişim Politikası (üç hat ayrı)

| Hat | Token'lar | Durum |
|---|---|---|
| **Eğitim** | GPTBot, ClaudeBot, CCBot, Google-Extended, Applebot-Extended | Hepsi `*` grubuna düşüyor → **izinli (örtük)**; açık karar yok |
| **Arama / atıf** | OAI-SearchBot, Claude-SearchBot, PerplexityBot, Googlebot | **İzinli** |
| **Kullanıcı tetiklemeli** | ChatGPT-User ("uygulanmayabilir"), Claude-User (uyar), Perplexity-User ve Google-Agent (genelde yok sayar) | robots.txt'te kısıtlama yok; zaten robots.txt bunların hepsini bağlamaz. Korunacak özel içerik yok |
| WAF (Cloudflare) | — | **Resmi olarak test edilmedi** (`--ua-matrix` çalıştırılmadı). 6 tek seferlik sahte-UA `GET /` isteğinin hepsi 200 döndü; bu doğrulanmamış trafiğe davranıştır, gerçek botların geçtiğini kanıtlamaz. Panelde "AI Crawl Control / Block AI bots" ayarını doğrulayın |

## Bulgular (önceliğe göre)

### A1 — Şifre alanının DOM değeri yenilemeden sonra ~0,6 sn boyunca karışık/eski
**Öncelik: P1 · Önem: Medium**

Kanıt (Playwright, masaüstü, "Yeni şifre oluştur" tıklaması; `#generated-password` değeri):

| Tıklamadan sonra | Alan değeri |
|---|---|
| 0 ms | `d!gT|`i}_^`7XU~&(h` (eski şifre; yeni durum zaten üretildi) |
| 80 ms | `pWWWM1q6#pB#8)yL?N` (karışık) |
| 200 ms | `1W)s]C4I$(tr%+;.@y` |
| 400 ms | `1W)>]ecIs/k0>`d[JA` (hâlâ karışık) |
| 700 ms | `1W)>]ecIs/k0%`d;Tc` (**nihai**) |
| 1100 ms | `1W)>]ecIs/k0%`d;Tc` |

`PasswordGenerator.svelte` → `show()` ekranı karıştırma animasyonu (`SCRAMBLE_DURATION = 620`) boyunca `displayed` ile günceller; `<input value={displayed}>` bu yüzden gerçek `password`'dan ayrışır. İnsanlar için bu görsel bir keyif; ancak DOM okuyan veya tıklar tıklamaz değeri alan bir ajan **yanlış/eski bir dizi** okuyabilir (Kopyala düğmesi ise doğru `password` değerini kopyalar). `prefers-reduced-motion` ve gizli sekmede animasyon atlanıyor; ajan tarayıcıları genelde bunu ayarlamaz. (Slider/+/− yolu `refresh(false)` ile animasyonsuz çalışıyor; etkilenen yollar: yenile düğmesi, karakter türü kutuları, hero bağlantısı.)

Öneri (iki seçenek):
- **Minimum:** Animasyon sürerken alana `aria-busy={scrambling}` ve `data-state={scrambling ? 'scrambling' : 'ready'}` ekleyin; böylece "kararlı durum" makine tarafından da okunabilir.
- **Sağlam:** `<input>` değerini her zaman gerçek `password` yapın; karıştırma efektini ayrı, `aria-hidden="true"` bir katmanda (aynı konumda `<span>`) gösterip animasyon sırasında yalnızca o katmanı görünür tutun. Böylece DOM'daki değer, panodaki değer ve nihai görüntü hiçbir an ayrışmaz.
Doğrulama: aynı sondayı yeniden çalıştırıp t=0 ms örneğinin yeni şifreye eşit olduğunu görün.
Dosya: `src/lib/components/PasswordGenerator.svelte` (`show()` ve satır ~321–328 `<input … value={displayed}>`).

### A2 — Onay kutularının erişilebilir adı görünen etiketle uyuşmuyor (Label in Name)
**Öncelik: P1 · Önem: Low**

Kanıt: 4 `checkbox` için `aria-label="Büyük harfler" | "Küçük harfler" | "Rakamlar" | "Semboller"`, görünen etiket ise `ABC | abc | 123 | #$&` (sondada: `labels[0].innerText` = "ABC", `aria-label` = "Büyük harfler"). `aria-label`, `<label>` içeriğinin yerine geçtiği için ad "Büyük harfler" olur; görünen metin ("ABC") ad içinde yok (WCAG 2.5.3). Ses komutu ve metne göre eşleştiren ajanlar "ABC" ile hedefleyemeyebilir.
Öneri: `aria-label={`${option.label} ${option.description.toLowerCase()}`}` (ör. "ABC büyük harfler") veya görünür etikete açıklamayı ekleyin.
Dosya: `src/lib/components/PasswordGenerator.svelte` (satır ~434, `aria-label={option.description}`).

### A3 — Hero'daki "Şifre Oluşturucu" bağlantısı aslında bir eylem düğmesi
**Öncelik: P1 · Önem: Low**

Kanıt: `<a href="#sifre-olusturucu" … onclick={() => refresh()}>`: tıklamak bir sayfa içi çapaya gider **ve** yeni şifre üretir. Anlamsal rol ("link") ile davranış ("eylem") uyuşmuyor; ajan bunu gezinme sanabilir. `agent-friendly-pages` kriteri: eylemler için `<button>`, gezinme için `<a href>`.
Öneri: Metni düz bırakın veya `<button type="button" class="…">` kullanın; yenileme zaten yanındaki düğmede var.
Dosya: `src/lib/components/PasswordGenerator.svelte` (satır ~305–311).

### A4 — Agent-UX "2 input without label[for]" (buluşsal ceza; gerçek hata değil)
**Öncelik: P3 · Önem: Info**

Kanıt: `inputs_without_label: 2` (−8 puan) ancak `inputs_without_aria: 0` ve erişilebilirlik ağacında `unnamed_interactive: 0`. Etkilenen iki alan (`#generated-password` salt-okunur metin kutusu ve `#length` kaydırıcı) `aria-label` ile adlı (sondada doğrulandı: "Oluşturulan şifre", "Şifre uzunluğu"). Gerçek bir ad hatası yok; puan yalnızca `label[for]` bulunmamasından kaynaklanıyor.
Öneri (isteğe bağlı): Görsel olarak gizli `<label for="generated-password">`/`for="length"` eklemek puanı 100'e yaklaştırır; işlev kazancı yok.

### A5 — `Accept` başlığı yalnızca `text/markdown` (veya `text/plain`, `application/json`) ise 406
**Öncelik: P1 (keşif) · Önem: Low**

Kanıt (`curl`): `Accept: text/markdown` → **406 Not Acceptable**; `Accept: text/plain` → 406; `Accept: application/json` → 406; `Accept: text/markdown, */*;q=0.1` → 200; `Accept: */*` → 200. Yani yalnızca dar bir `Accept` gönderen bir istemci, HTML'e geri düşmek yerine 406 alıyor (`Vary: Accept` de yok). Kaynağı belirsiz (yanıtta `x-powered-by-plesk`, `ARR/3.0` var → Plesk/IIS/ARR katmanı veya bir WAF kuralı olabilir; depodaki `web.config`'te bu davranışı yaratan bir kural yok). RFC 9110 sunucuya 406 vermeyi izin verir ama genel uygulama, eşleşmeyen `Accept` için varsayılan temsili sunmaktır.
Öneri: Barındırıcıdan (Atak Domain/Plesk) veya Cloudflare kurallarından bu 406'nın kaynağını bulun; hedef: `Accept` ne olursa olsun HTML ile 200. Bu bir Markdown uygulaması gerektirmez; sadece sertliği giderir. Googlebot ve tarayıcılar `*/*` gönderdiği için Arama etkilenmiyor.

### A6 — `/.well-known/security.txt` süresi dolmuş barındırıcı varsayılanı
**Öncelik: P3 · Önem: Low**

Kanıt: 200 `text/plain`; içerik: "This file is added by Plesk · `Contact: mailto: destek@atakdomain.com` · `Expires: 2025-01-18T00:00:00+03:00`". `Last-Modified: 2025-01-10`. Depoda böyle bir dosya yok (Plesk üretmiş). RFC 9116'ya göre süresi dolmuş `Expires` dosyası bayat kabul edilir; iletişim da bu projenin geliştiricisi değil barındırıcının destek adresi.
Öneri: Plesk'te devre dışı bırakın veya depoya `static/.well-known/security.txt` ekleyin (derleme çıktısında göründüğünü ve Plesk'in dosyasını ezdiğini doğrulayın): `Contact:` (sizin güvenlik iletişim adresiniz), gelecekteki bir `Expires:`, `Preferred-Languages: tr, en`, `Canonical: https://www.sifreolusturucu.com/.well-known/security.txt`. İletişim adresi sizin tercihinizdir; bu raporda yazılmadı.

### A7 — Lighthouse Agentic Browsing X/N ölçülemedi
**Öncelik: süreç boşluğu · Önem: Medium**

Kanıt: `lighthouse_agentic.py --strategy both` → `psi-mobile` ve `psi-desktop` için "PSI returned HTTP 429: Quota exceeded … Queries per day". Google API anahtarı yapılandırılmamış.
Çözüm: `/seo google setup` ile ücretsiz bir Google API anahtarı ekleyip `lighthouse_agentic.py <url> --strategy both --json` komutunu yeniden çalıştırın; ya da yerelde `npx lighthouse@latest <url> --only-categories=agentic-browsing --output=json` alıp `--from-json` ile okutun (yerel Node v20.14.0; en güncel Lighthouse'un Node gereksinimi daha yüksek olabilir — denenmedi). Sayım yolları: kesire girecek denetimler `agent-accessibility-tree`, `cumulative-layout-shift`, `llms-txt` (geçerli bir dosya varsa) ve WebMCP denetimleri (yalnızca site araç kaydediyorsa) — bunlar seçenektir, hedef değildir.

### A8 — Keşif katmanı: llms.txt ve Markdown yok (isteğe bağlı fırsat)
**Öncelik: P1 (llms.txt, Lighthouse'a göre) / P1 (Markdown) · Önem: Info**

Kanıt: `/llms.txt` → 404 (`lighthouse: not-applicable`, fraksiyondan düşer); `/index.md` → 404; `Accept: text/markdown` → 406 (A5); `<link rel="alternate" type="text/markdown">` yok.
Değerlendirme: Bu kusur değil, fırsat. Google Arama llms.txt'i yok sayar; hiçbir tüketici ajanın bunu ya da Markdown'ı istediği kamuya açık biçimde doğrulanmadı. Tek sayfalık bir site için ayrı `.md` URL'si yararsız çoğaltma olur (Mueller ve Bing'in "kullanıcıya gösterilmeyen sayfa" ve tarama yükü uyarıları) → **Markdown önerilmiyor**. llms.txt ise sıfır maliyetli; yayınlanırsa Lighthouse sayımına geçerli bir "pass" ekler.
Hazır dosya (kaynak: `static/llms.txt`; Lighthouse kuralları: H1 + en az 1 Markdown bağlantısı + 50+ karakter; UTF-8):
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
IIS'in Türkçe karakterleri doğru servis etmesi için `static/web.config` → `<staticContent>` içine ekleyin (aksi halde `text/plain` charset'siz gider; `requests` gibi istemciler ISO-8859-1 varsayabilir):
```xml
<remove fileExtension=".txt" />
<mimeMap fileExtension=".txt" mimeType="text/plain; charset=utf-8" />
```
Doğrulama: `curl -sI https://www.sifreolusturucu.com/llms.txt` → `200` + `charset=utf-8`; `agentic_check.py` → `llms-txt: pass`. Uyarı: Google Arama bu dosyayı yok sayar; sıralama/alıntı iddiası yapmayın.

### A9 — robots.txt: açık politika ve (isteğe bağlı) Content-Signal
**Öncelik: P1 (Content-Signal: yokluk = info) · Önem: Low**

Kanıt: `content-signal: info` — satır yok; tek `*` grubu. Eğitim politikası **sahibin kararıdır**; `agentic_fix.py robots` bu yüzden `ai-train` değerini sizden ister. Seçenek A (mevcut durumu beyan; önerilen) ve B (yalnızca eğitimi reddet) tam metinleriyle `geo.md` → "Hazır içerik" §1/§1b'dedir. Seçenek A özeti:
```
# Sifre Olusturucu - https://www.sifreolusturucu.com/
# Arama motorlari ve yapay zeka arama/yanit botlari serbest.
# Content-Signal bir tercih beyanidir (Cloudflare Content Signals Policy, CC0); uygulama garantisi yoktur.

User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /

Sitemap: https://www.sifreolusturucu.com/sitemap.xml
```
Durum notları: Content-Signal, Cloudflare'in CC0 politikasıdır (2025-09-24); IETF bireysel taslağı 2026-04-04'te süresi doldu, AIPREF sözlüğü uzlaşıya varmadı; Google'dan bu alana dair bir ifade bulunmadı → bir tercih beyanıdır, etkisi doğrulanmış değildir. Arama botlarını engellemeyin. Not: Cloudflare yönetimli robots.txt açık değil (canlı dosya depodakiyle birebir).
Dosya: `static/robots.txt`.

### A10 — WebMCP / ai-catalog / A2A: önerilmiyor
**Öncelik: P2–P3 · Önem: Info**

Kanıt: formlar 0, `registerTool(` çağrısı 0, `document.modelContext`/`navigator.modelContext` yok (`webmcp-tools: info`, `entry-point: na`, `form-annotations: na`); `/.well-known/ai-catalog.json` 404 ve işaretlenmemiş (`na`).
Değerlendirme: WebMCP W3C Community Group taslağıdır (WebKit karşı, Mozilla tarafsız; 2026-09-23 kontrol); form/işlem odaklı sitelerde isteğe bağlı bir geliştirmedir. Bu sitede bir `generate_password` aracı kaydetmek, üretilen parolayı ajanın (dolayısıyla yapay zekâ sağlayıcısının) bağlamına taşıyacağından sitenin "parola hiçbir yere gönderilmez" vaadiyle çelişir → **bilerek eklenmesin**. `ai-catalog.json` yalnızca listelenecek gerçek bir ajan kaynağı (MCP sunucusu vb.) olursa yayınlanmalı; boş/yanlış bir katalog Lighthouse'ta sayılan başarısızlık olur.

## Standart durumu notları (kontrol tarihi 2026-09-23)

- **Content-Signal:** Cloudflare CC0 politikası (2025-09-24); IETF taslağı süresi doldu (2026-04-04); AIPREF uzlaşısı yok → taslak/tercih beyanı.
- **WebMCP:** W3C Community Group taslağı, standart değil; WebKit karşı, Mozilla tarafsız.
- **ai-catalog.json (ARD 1.0):** erken belirtim; Lighthouse 13.5 `ard-schema` ile doğruluyor.
- **Web Bot Auth:** `draft-ietf-webbotauth-httpsig-protocol-00` (2026-09-01) taslağı; site sahibi imza doğrulamayı kenarda (Cloudflare) yapar, anahtar dizini yayınlamaz.
- **llms.txt:** topluluk önerisi (llmstxt.org); Google Arama yok sayar; Lighthouse sayar.

## Öncelikli düzeltme sırası

1. **A1** (durum kararlılığı; ajan doğruluğu) — `PasswordGenerator.svelte`
2. **A7** (Google API anahtarıyla Lighthouse X/N'yi ölçün) — süreç
3. **A2, A3** (etiket/rol tutarlılığı) — `PasswordGenerator.svelte`
4. **A9 + A8** (açık robots politikası, isteğe bağlı llms.txt + `.txt` MIME) — `static/robots.txt`, `static/llms.txt`, `static/web.config`
5. **A5, A6** (406 ve süresi dolmuş security.txt) — barındırıcı/Cloudflare/Plesk

Hiçbir madde sıralama, alıntı veya trafik artışı vaat etmez; her düzeltme ilgili kontrolün yeniden çalıştırılmasıyla (`agentic_check.py`, `agent_ux_check.py`, sonda betiği) doğrulanır.
