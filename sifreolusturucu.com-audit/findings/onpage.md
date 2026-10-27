# Sayfa İçi (On-Page) SEO — sifreolusturucu.com

- **Denetlenen URL:** https://www.sifreolusturucu.com/ (canlı HTML: `raw/render.json`; `parse_html.py --json`)
- **Hedef sorgular:** "şifre oluşturucu", "sifre olusturucu", "güçlü şifre oluşturucu", "rastgele şifre oluşturucu", "parola oluşturucu", "güvenli şifre oluştur"
- **Not:** Puan sezgiseldir (Claude SEO modeli), Google'ın iç sinyali değildir.

## On-Page Puanı: 68/100

| Alan | Puan | Özet |
|---|---|---|
| Title | 7/10 | 53 karakter, ana kelime başta; "Güvenli ve Güvenilir" tekrarı, "güçlü/rastgele" yok |
| Meta description | 5/10 | 134 karakter (150–160 hedefin altında), "şifre oluşturun" 2 kez, ayırt edici fayda yok |
| H1 | 8/10 | Tek H1, birebir ana kelime |
| Başlık hiyerarşisi | 7/10 | H1→H2→H3 düzgün; yinelenen "Karmaşıklık" H3'ü, büyük/küçük harf tutarsızlığı |
| Anahtar kelime kullanımı | 8/10 | Doğal; ilk 100 kelimede var; "parola", "rastgele" varyasyonları zayıf |
| İç bağlantılar | 3/10 | Tek sayfa; yalnızca logo/footer `/` bağlantısı |
| Canonical / robots / OG / Twitter | 9/10 | Tam; canonical'da sondaki `/` tutarsızlığı (bilgi) |
| Görsel alt metinleri | 6/10 | Tümünde var; yazım hataları, bazıları anlamsız |
| URL | 10/10 | Kök alan adı, kısa |

## Neler iyi
- Title, H1, og:title ve ilk paragraf "Şifre Oluşturucu" ile başlıyor; ana kelime/niyet uyumu net.
- `index, follow`, canonical, og:* (görsel dahil), twitter:card `summary_large_image`, `og:locale tr_TR`, `<html lang="tr">` mevcut.
- Tek H1, mantıklı H2 bölümleri (güç → neden → SSS), SSS soruları H3 olarak gerçek arama sorgularına karşılık geliyor ("8 karakterli şifre nasıl oluşturulur", "dünyanın en zor şifresi").
- `metadata_template.py`: şablon metadata riski düşük (`templated: false`).
- Görsellerde width/height ve `loading="lazy"` var (CLS/performans açısından iyi).

---

## Bulgular

### 1. Meta description kısa, tekrarlı ve ayırt edici fayda içermiyor
- **Önem:** Medium
- **Kanıt:** Mevcut (134 karakter): *"Şifre Oluşturucu uygulamamızı kullanarak en güçlü şifre oluşturun! Ücretsiz şifre oluşturucumuzla güvenli ve karmaşık şifre oluşturun."* — "şifre oluşturun" iki kez, "uygulamamızı/oluşturucumuzla" dolgu; rakiplerin hepsinin öne çıkardığı "tarayıcıda üretilir, sunucuya gönderilmez" vaadi yok. "rastgele" ve "parola" geçmiyor.
- **Öneri (hazır metin):**
  - **Önerilen (157 karakter):** `Güçlü, rastgele şifre ve parola oluşturun. Şifreler tarayıcınızda kriptografik olarak üretilir, hiçbir sunucuya gönderilmez. Ücretsiz, kayıtsız, açık kaynak.`
  - Alternatif (152 karakter): `Güçlü ve rastgele şifreleri saniyeler içinde oluşturun. Şifreler tarayıcınızda üretilir, hiçbir sunucuya gönderilmez. Ücretsiz, kayıtsız ve açık kaynak.`
  - Her ikisi `metadata_template.py` kontrolünden geçti (şablon bayrağı yok). og:description ve twitter:description aynı sabitten beslendiği için otomatik güncellenir.
- **Dosya:** `src/lib/data/structuredData.ts` (`PAGE_DESCRIPTION`)

### 2. Title'da tekrar var, "güçlü / rastgele" niyeti eksik
- **Önem:** Medium
- **Kanıt:** Mevcut (53 karakter): *"Şifre Oluşturucu, Güvenli ve Güvenilir Parola Oluştur"* — "Güvenli ve Güvenilir" eş anlamlı tekrar; hedef sorgulardaki "güçlü" ve "rastgele" yok. Rakip başlıkları: "Rastgele Şifre Oluşturucu | ExpressVPN", "Şifre oluşturucu - Güçlü, rastgele parolalar oluşturun | Proton", "Güçlü Şifre Oluşturucu — Güvenli ve Rastgele".
- **Öneri (hazır metin):**
  - **Önerilen (59 karakter):** `Şifre Oluşturucu – Güçlü, Rastgele ve Güvenli Şifre Oluştur`
  - Alternatif (60 karakter): `Şifre Oluşturucu: Güçlü ve Rastgele Şifre Oluştur | Ücretsiz`
  - "parola" varyasyonu meta description ve H2'lerde zaten var; title'ı 60 karakter içinde tutmak için eklenmedi.
- **Dosya:** `src/lib/data/structuredData.ts` (`PAGE_TITLE`)

### 3. Hero alt metni: hitap tutarsızlığı, gereksiz kendi kendine bağlantı, dolgu
- **Önem:** Low
- **Kanıt:** `PasswordGenerator.svelte`: *"Şifre Oluşturucu ile Hızlı ve Güvenli Şifreler Oluşturun. Hemen şifre oluşturmaya başla"* — "Oluşturun" (siz) ile "başla" (sen) karışık; rozet de "Tarayıcında" (sen). Cümle ortasında Başlık Harfleri, sonda nokta yok. "Şifre Oluşturucu" kelimesi `#sifre-olusturucu`'ya giden ve tıklanınca şifre yenileyen bir `<a>` içinde — kullanıcı için beklenmedik davranış, SEO değeri yok.
- **Öneri (hazır metin, "siz" hitabıyla):** `Uzunluğu ve karakter türlerini seçin; güçlü, rastgele şifreniz anında hazır. Şifre tarayıcınızda üretilir, hiçbir yere gönderilmez ve kaydedilmez.` (146 karakter). Rozet: `Tarayıcınızda üretilir, hiçbir yere gönderilmez`. Bağlantıyı kaldırın (yenileme zaten ikon butonunda var).
- **Dosya:** `src/lib/components/PasswordGenerator.svelte`

### 4. Yinelenen ve tutarsız başlıklar
- **Önem:** Low
- **Kanıt:** H3'ler: "Karmaşıklık: Harflerden Sayılara Her Şeyi Kullanın" ve "Karmaşıklık: Farklı Karakter Tiplerini Kullanın" aynı konu. H2 "Bir parolayı güçlü yapan nedir?" cümle düzeninde, diğer H2'ler Başlık Düzeninde. "Şifre Uzunluğu: Hedeflerinizi Güvence Altına Alın" ve "Anlaşılabilirlik…" başlıkları içerikle zayıf ilişkili.
- **Öneri:** İkinci "Karmaşıklık" bloğunu "Uzunluk mu Karmaşıklık mı?" olarak yeniden yazın veya kaldırın; "Anlaşılabilirlik: Şifrenizi Anlamlı Hale Getirin" → "Hatırlanabilir Şifre: Parola Öbeği (Passphrase)"; "Şifre Uzunluğu: Hedeflerinizi Güvence Altına Alın" → "Şifre Kaç Karakter Olmalı?". H2'leri tek bir düzene getirin, ör. "Bir Parolayı Güçlü Yapan Nedir?". (İçerik doğruluğu düzeltmeleri için bkz. `content.md` Bulgu 1 ve 5.)
- **Dosyalar:** `src/lib/data/sections.ts`, `src/routes/+page.svelte`

### 5. İç bağlantı ve site mimarisi neredeyse yok
- **Önem:** Medium
- **Kanıt:** `parse_html.py`: yalnızca 2 iç bağlantı (logo ve footer telif yazısı, ikisi de `/`). Sitemap'te tek URL. Gizlilik/hakkında/yöntem sayfası yok; konuyla ilgili destekleyici içerik yok.
- **Öneri:** Önce güven sayfaları: `/gizlilik`, `/hakkinda` (footer'dan bağlantı). Sonra yalnızca **ayrı bir arama niyeti olan** az sayıda gerçek araç/rehber düşünülebilir (ör. ana sayfada "Hatırlanabilir (kelime tabanlı)" modu; ayrı rehber "Güçlü Şifre Nasıl Oluşturulur?"). "8 karakterli şifre oluşturucu", "10 karakterli…" gibi yalnızca sayı değişen programatik sayfalardan kaçının (doorway/scaled content riski). Sayfa içinde "Şifre Oluşturucu Nasıl Çalışır?" bölümüne ve SSS'den araca (`#sifre-olusturucu`) açıklayıcı bağlantılar verin.
- **Dosyalar:** `src/lib/components/SiteFooter.svelte`, `src/routes/sitemap.xml/+server.ts`, yeni `src/routes/*`

### 6. Görsel alt metinleri: yazım hataları ve düşük bilgi değeri
- **Önem:** Low
- **Kanıt:** `"Kullanıcı şifre oluşturduğu adetini simgeleyen sayılara bakıyor"` ("adedini"), `"…keyiflice internette surf yapıyor.."` ("sörf", çift nokta), `"Karmaşık Şifreyi Özetleyen Sözlük Tutan bir kadın resmi"` ("resmi" gereksiz, anlam bulanık).
- **Öneri (hazır metinler):**
  - sifreni-uzun-tut.webp → `Hedef tahtasının önünde duran adam: uzun şifre hesabınızı korur`
  - karmasik-sifre-olustur.webp → `Elinde karakter sözlüğü tutan kadın: farklı karakter türleri`
  - her-hesaba-yeni-sifre-olustur.webp → `Her hesap için ayrı şifreyi simgeleyen sayılara bakan kullanıcı`
  - sifre-olusturucu-ile-guvenli-gezin.webp → `İnternette güvenle gezinen adam`
- **Dosya:** `src/lib/data/sections.ts`

### 7. WebPage şema açıklaması dil bilgisi açısından bozuk
- **Önem:** Low
- **Kanıt:** `structuredData.ts` `webPage.description`: *"Rastgele Şifre Oluşturucu, çevrimiçi hesaplarınızı güvende tutmak için güçlü ve güvenli şifreler oluşturun."* (özne–yüklem uyumsuz). Ayrıca `dateModified` yok.
- **Öneri:** `description: PAGE_DESCRIPTION` kullanın (tek kaynak) ve `dateModified` ekleyin. Şema tiplerinin derin incelemesi şema bölümündedir.
- **Dosya:** `src/lib/data/structuredData.ts`

### 8. Canonical ve og:url'de sondaki eğik çizgi tutarsızlığı
- **Önem:** Info
- **Kanıt:** canonical ve og:url `https://www.sifreolusturucu.com` (eğik çizgisiz), sitemap `<loc>https://www.sifreolusturucu.com/</loc>`. Kök URL için Google ikisini aynı kabul eder; sorun değil, yalnızca tutarlılık.
- **Öneri:** `<link rel="canonical" href="{SITE_URL}/">` ve `og:url` için de `${SITE_URL}/`.
- **Dosya:** `src/routes/+page.svelte`

### 9. `meta keywords` etiketi
- **Önem:** Info
- **Kanıt:** `+page.svelte` 7 varyasyonlu `keywords` etiketi içeriyor.
- **Öneri:** Google bu etiketi kullanmaz; zararsız, kaldırılması isteğe bağlı. Varyasyonları ("sifre olusturucu", "parola oluşturucu") görünür metinde doğal biçimde kullanmak daha anlamlı (ör. SSS'de "Parola oluşturucu ile şifre oluşturucu arasında fark var mı?").
- **Dosya:** `src/routes/+page.svelte`
