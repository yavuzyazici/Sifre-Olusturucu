# Görsel (Image) SEO Bulguları

- Hedef: https://www.sifreolusturucu.com/ · kaynak: `src/lib/components/*`, `src/lib/data/sections.ts`, `static/resimler/*`, `static/*.svg|ico|png`
- Tarih: 2026-10-27 · Araçlar: `render.json` (canlı HTML), canlı `curl -I` başlıkları, yerel dosya boyutları/piksel ölçüleri, Browser paneli ile DOM ölçümü (375 px)
- **Görsel skoru: 80 / 100**

## Özet

Ana sayfada 23 `<img>` var: 1 logo (SVG), 6 içerik illüstrasyonu (WebP) ve 16 akordiyon oku ikonu (SVG, `alt=""`). Bunlara ek olarak meta etiketlerinde bir OG görseli (PNG) ve yalnızca 404 sayfasında kullanılan bir GIF var. Biçim ve ağırlık açısından durum iyi: içerik görselleri 39-65 KB WebP (toplam ~264 KB). Asıl teknik hata: 6 içerik görselinin tamamı `width="523" height="326"` ile işaretli ama yalnızca biri gerçekten bu oranda; diğer 5'inin gerçek yüksekliği farklı (296-368 px). Ayrıca yalnızca 404 sayfasında kullanılan `404-page.gif` 3,26 MB.

## Envanter

| Görsel | Biçim | Boyut (bayt) | Gerçek px | Bildirilen px | Konum |
|---|---|---|---|---|---|
| `sifre-olusturucu.svg` (logo) | SVG | 13.154 (gzip ~5,4 KB) | 374x48 (viewBox) | 300x48 | Header, hero üstü; eager + `<link rel=preload>` |
| `sifreni-uzun-tut.webp` | WebP | 39.366 | 523x326 | 523x326 | İçerik 1, lazy |
| `karmasik-sifre-olustur.webp` | WebP | 44.948 | 523x**296** | 523x326 | İçerik 2, lazy |
| `her-hesaba-yeni-sifre-olustur.webp` | WebP | 39.232 | 523x**311** | 523x326 | İçerik 3, lazy |
| `anlasilabilir-sifre-olustur.webp` | WebP | 64.706 | 523x**368** | 523x326 | İçerik 4, lazy |
| `sifre-olustururken-karmasikliga-dikkat-et.webp` | WebP | 38.606 | 523x**315** | 523x326 | İçerik 5, lazy |
| `sifre-olusturucu-ile-guvenli-gezin.webp` | WebP | 43.628 | 523x**302** | 523x326 | İçerik 6, lazy |
| `arrow-down.svg` (x16) | SVG | 246 | - | 24x24 | FAQ ikonu, `alt=""`, lazy |
| `sifre-olusturucu-og.png` | PNG | 84.857 | 2121x1114 | (etiket yok) | `og:image` / `twitter:image` |
| `404-page.gif` | GIF | **3.257.602** | 800x600 | - | Yalnızca 404 sayfası (CSS arka plan) |
| `favicon.ico` | ICO | 13.626 | 256x256 | `sizes="512x512"` | `<link rel=icon>` |
| `favicon.png` | PNG | 15.753 | 512x512 (şeffaf) | 512x512 | `apple-touch-icon` |

Canlıdaki bayt boyutları yerel `static/` ile aynı (HTTP `Content-Length` doğrulandı). Tüm görseller 200 döner, MIME doğru (`image/webp`, `image/svg+xml`, `image/png`).

## Neler iyi

- Modern biçim: içerik görselleri WebP; her biri 100 KB hedefinin altında (en büyüğü 64,7 KB). Sayfa görsel ağırlığı toplam ~264 KB + logo.
- Logo `loading="lazy"` DEĞİL, eager ve `<link rel="preload" as="image" href="/sifre-olusturucu.svg">` ile önceden yükleniyor (`src/app.html:31`). Hero arka planı satır içi SVG, ek istek yok.
- 6 içerik görseli sayfanın aşağısında, `loading="lazy"` ve `width`/`height` içeriyor (değerler yanlış, bkz. G1); ekranın üstünde lazy yüklenen görsel yok.
- Alt metinler dolu: 6/6 içerik görselinde, logoda var; dekoratif ok ikonlarında doğru biçimde `alt=""`.
- Dosya adları açıklayıcı, küçük harf, tire ayraçlı, ASCII (`sifreni-uzun-tut.webp`).
- `/resimler/` için sunucu başlığı `Cache-Control: public, max-age=2592000` (30 gün); `web.config` doğru MIME eşlemeleri içeriyor.
- SVG sunucuda gzip ile sıkıştırılıyor (13.154 B → 5.464 B).
- OG görseli 1.9:1 oranında (2121x1114), 85 KB, wordmark ortada; `og:image` + `twitter:image` + `summary_large_image` mevcut.

## Bulgular

### G1 · Medium · İçerik görsellerinin `width`/`height` değerleri 5/6 görselde gerçek orana uymuyor
- Kanıt: `ContentBlock.svelte:14-15,36-37` tüm görsellere sabit `523x326` yazıyor. Gerçek yükseklikler: 296, 311, 368, 315, 302 (yalnızca ilki 326). `app.css:715-719` içindeki `img { width:100%; height:auto }` kuralı nedeniyle tarayıcı önce 523:326 oranında yer ayırıyor, görsel yüklenince gerçek orana geçip içeriği kaydırıyor. 375 px ekranda ölçüm: ayrılan 189 px; yüklenince 171 / 180 / 213 px (diğer ikisi hesapla 182 / 175 px). Lazy görseller çoğunlukla ekran dışında yüklendiği için CLS etkisi küçük ama düzeltmesi bedava ve Lighthouse'un "oran uyuşmazlığı" uyarısını giderir.
- Öneri: Her görselin gerçek `width/height` değerini `sections.ts` içindeki `image` nesnesine taşıyın, `ContentBlock` bunları kullansın:
  ```ts
  // sections.ts: image tipine ekle
  image: { src: string; alt: string; title?: string; width: number; height: number };
  // değerler
  sifreni-uzun-tut.webp                           -> width: 523, height: 326
  karmasik-sifre-olustur.webp                     -> width: 523, height: 296
  her-hesaba-yeni-sifre-olustur.webp              -> width: 523, height: 311
  anlasilabilir-sifre-olustur.webp                -> width: 523, height: 368
  sifre-olustururken-karmasikliga-dikkat-et.webp  -> width: 523, height: 315
  sifre-olusturucu-ile-guvenli-gezin.webp         -> width: 523, height: 302
  ```
  ```svelte
  <!-- ContentBlock.svelte (iki <img> için de) -->
  <img src={block.image.src} alt={block.image.alt} title={block.image.title}
       width={block.image.width} height={block.image.height}
       loading="lazy" decoding="async" class="overflow-hidden object-cover" />
  ```
- Dosya: `src/lib/data/sections.ts:7-12,23-84` ve `src/lib/components/ContentBlock.svelte:10-18,32-40`

### G2 · Medium · `404-page.gif` 3,26 MB
- Kanıt: `static/resimler/404-page.gif` = 3.257.602 bayt (800x600 GIF). `+error.svelte` içinde CSS `background-image` olarak yükleniyor; yalnızca 404 sayfasında. Ana sayfada yüklenmiyor, bu yüzden Core Web Vitals'ı etkilemiyor ama 404'e düşen her ziyaretçi 3+ MB indiriyor (tavsiye: hero/banner için <200 KB, kritik eşik >700 KB).
- Öneri: Animasyonu `<video autoplay loop muted playsinline>` (MP4/WebM, tipik olarak GIF'in %5-10'u) ya da animasyonlu WebP/AVIF'e çevirin; olmazsa statik bir WebP kullanın. Hedef <200 KB.
- Dosya: `static/resimler/404-page.gif`, `src/routes/+error.svelte` (stil bloğu `.four-zero-four-bg`)

### G3 · Low · Üç alt metin hatalı/zayıf, biri görseli yanlış anlatıyor
- Kanıt ve öneri (görseller incelendi):
  - `karmasik-sifre-olustur.webp` (`sections.ts:35`): "Karmaşık Şifreyi Özetleyen Sözlük Tutan bir kadın resmi". Gereksiz "resmi", rastgele büyük harf. Görselde açık kitabı inceleyen kadın, arkasında "Dictionary A-Z" ve soru işareti var. Öneri: `Açık kitabı inceleyen kadının arkasında A-Z sözlüğü ve soru işareti görünüyor`
  - `her-hesaba-yeni-sifre-olustur.webp` (`sections.ts:47`): "Kullanıcı şifre oluşturduğu adetini simgeleyen sayılara bakıyor" dilbilgisi bozuk. Görselde 01-04 numaralı halkaları gösteren bir adam var. Öneri: `Adam, her hesap için ayrı şifreyi simgeleyen 01'den 04'e numaralı halkaları gösteriyor`
  - `sifre-olusturucu-ile-guvenli-gezin.webp` (`sections.ts:83`): "Adam Şifre Oluştur uygulamasını ... internette surf yapıyor.." çift nokta, "Şifre Oluştur" (ürün adı yanlış), "surf" ve görselle ilgisi zayıf. Görselde telefon tutan sakallı adam, etrafında .com/.org/.net/.de alan adı balonları ve "www.domainnames." arama çubuğu var. Öneri: `Telefonla internette gezinen sakallı adamın çevresinde .com, .org ve .net alan adı simgeleri`
  - Diğer üç alt metin kabul edilebilir; anahtar kelime doldurma yok.
- Dosya: `src/lib/data/sections.ts:35,47,83`

### G4 · Low · `title` özniteliği tutarsız (2 görselde yok, 4'ünde var)
- Kanıt: `sections.ts` içinde `title` yalnızca 3., 4., 5., 6. görselde. `title` bir sıralama faktörü değil, mobilde görünmez; erişilebilirlik için de alt'ı tekrarlıyor.
- Öneri: Ya hepsine tutarlı ekleyin ya da kaldırın (kaldırmak daha temiz). Logodaki `title="Şifre Oluşturucu"` (alt ile aynı) ve artık gereksiz `style="color: transparent"` da silinebilir.
- Dosya: `src/lib/data/sections.ts:48,60,72,84`, `src/lib/components/SiteHeader.svelte:6,10`

### G5 · Low · Logo `width/height` oranı SVG'nin gerçek oranıyla uyuşmuyor
- Kanıt: `<img ... width="300" height="48">` (oran 6.25:1) ama SVG viewBox `374x48` (7.79:1). Mobilde `max-[640px]:w-[250px]` ile ölçülen gerçek boyut 250x32; ayrılan ilk alan 250x40. Header yüksekliği sabit (`h-20`) olduğundan aşağıya kayma olmaz, yalnızca logo kendi içinde ~4 px oynar.
- Öneri: `width="374" height="48"` yazın. Logo, LCP adayı olabileceği için `<img>` üzerine ve preload'a `fetchpriority="high"` ekleyin.
- Dosya: `src/lib/components/SiteHeader.svelte:7-8`, `src/app.html:31`

### G6 · Low · Duyarlı görsel yok (srcset/sizes), yüksek DPI ekranlarda yumuşak
- Kanıt: içerik görselleri tek boyut (523 px geniş); masaüstünde en fazla ~523 CSS px'te gösteriliyor, 2x ekranlarda bu 1046 fiziksel piksel isteyen alan için yarı çözünürlük demek. `<picture>` / AVIF yok; `decoding="async"` yok.
- Öneri: 523 + 1046 px WebP (veya AVIF) varyantları üretip `srcset="a-523.webp 523w, a-1046.webp 1046w" sizes="(min-width:1024px) 523px, 100vw"` kullanın; AVIF üstte `<picture>` ile. 2x dosya boyutu yaklaşık 2,5-3 kat artar (tahmin), AVIF bunu telafi eder. Mevcut durum küçük illüstrasyonlar için kabul edilebilir; öncelik düşük.
- Dosya: `src/lib/components/ContentBlock.svelte`, `static/resimler/*`

### G7 · Low · Favicon etiketleri gerçek dosyalarla uyuşmuyor
- Kanıt: `favicon.ico` yalnızca 256x256 PNG içeriyor ama etiket `sizes="512x512"` diyor (`app.html:7`). `apple-touch-icon` olarak 512x512 şeffaf `favicon.png` veriliyor (`app.html:8`); iOS şeffaf köşeleri siyaha boyar, standart boyut 180x180. SVG favicon / PNG `rel="icon"` yok. Google favicon için 48 px'in katı, taranabilir bir URL ister; mevcut dosyalar bunu karşılıyor, yalnızca düzensizlik var.
- Öneri:
  ```html
  <link rel="icon" href="/favicon.ico" sizes="any" />
  <link rel="icon" type="image/png" href="/favicon.png" sizes="512x512" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" /> <!-- 180x180, opak arka planlı -->
  ```
- Dosya: `src/app.html:7-8`, yeni `static/apple-touch-icon.png`

### G8 · Low · OG/Twitter görselinde boyut ve alt etiketleri yok
- Kanıt: `+page.svelte:30,39` yalnızca `og:image` / `twitter:image`. `og:image:width`, `og:image:height`, `og:image:alt`, `twitter:image:alt` yok. Görsel 2121x1114 (PNG, 85 KB): oran doğru, boyut fazlasıyla yeterli.
- Öneri:
  ```svelte
  <meta property="og:image:width" content="2121" />
  <meta property="og:image:height" content="1114" />
  <meta property="og:image:alt" content="Şifre Oluşturucu logosu" />
  <meta name="twitter:image:alt" content="Şifre Oluşturucu logosu" />
  ```
  İsteğe bağlı: 1200x630 sürümü çıkarıp boyutu ~60 KB altına indirin.
- Dosya: `src/routes/+page.svelte:30,39`

### G9 · Info · Logo ve favicon'lar kısa süreli önbellekte (4 saat)
- Kanıt: `sifre-olusturucu.svg`, `favicon.ico`, `favicon.png` yanıtlarında `Cache-Control: max-age=14400`; `/resimler/*` ise 30 gün. Kök dizindeki dosyalar `web.config` `location` kurallarına girmiyor.
- Öneri: `web.config`'e bu üç dosya için 30 günlük `location` kuralı ekleyin ya da logoyu `/resimler/` altına taşıyın (preload yolu da güncellenir). Ayrıca logo SVG'si (13 KB, metin yola çevrilmiş) SVGO ile küçültülebilir (~%30-40, tahmin).
- Dosya: `static/web.config` (sonuna `<location path="sifre-olusturucu.svg">` vb.)

### G10 · Info · 16 ok ikonu 16 ayrı `<img>` (tek önbellekli istek)
- Kanıt: `FaqAccordion.svelte:27-35`; her ikon `loading="lazy"`, 246 bayt, aynı URL, yani ağda tek istek. `alt=""` doğru (dekoratif). Satır içi SVG ya da CSS maske ile istek tamamen kaldırılabilir; kazanç çok küçük.
- Dosya: `src/lib/components/FaqAccordion.svelte:27-35`

### G11 · Info · İllüstrasyon lisansı / atıf durumunu doğrulayın
- Görsel stil (mor tonlu vektör illüstrasyonlar) hazır illüstrasyon kütüphanelerini andırıyor; bunlardan bazılarının ücretsiz lisansı atıf ister. Kaynak/lisans bu denetimde doğrulanamadı; kullandığınız setin lisans koşullarını kontrol edin.

## Yapılmayanlar / sınırlar

- Image SERP analizi yapılmadı (DataForSEO MCP bu oturumda yok).
- LCP öğesi sayısal ölçülemedi (Browser paneli bu çalıştırmada görünmez modda sayfa boyutu 0 döndürdü); masaüstü ekran görüntüsünde LCP adayı H1 / logo.
- Görsel meta verisi (IPTC/XMP) incelenmedi: Google için sıralama etkisi yok, yalnızca görüntü gösterimi.

## Kaynak dosya özeti

| Değişiklik | Dosya |
|---|---|
| Gerçek `width/height`, `decoding="async"` (G1, G6) | `src/lib/data/sections.ts`, `src/lib/components/ContentBlock.svelte` |
| 404 GIF'i küçült/dönüştür (G2) | `static/resimler/404-page.gif`, `src/routes/+error.svelte` |
| Alt metinler (G3), title (G4) | `src/lib/data/sections.ts:35,47,83` |
| Logo oranı + fetchpriority (G5) | `src/lib/components/SiteHeader.svelte:7-8`, `src/app.html:31` |
| Favicon etiketleri (G7) | `src/app.html:7-8`, `static/apple-touch-icon.png` (yeni) |
| OG görsel meta etiketleri (G8) | `src/routes/+page.svelte:30,39` |
| Logo/favicon önbellek süresi (G9) | `static/web.config` |
