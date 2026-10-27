# Görsel Analiz (Ekran Görüntüsü, Mobil, Ekranın Üstü) Bulguları

- Hedef: https://www.sifreolusturucu.com/ · Playwright (Chromium) ile 1920x1080, 1366x768, 768x1024, 375x812 ekran görüntüsü + Browser paneli ile DOM ölçümü (375 ve 360 px)
- Tarih: 2026-10-27
- **Görsel / UX skoru: 82 / 100**
- Ekran görüntüleri: `sifreolusturucu.com-audit/screenshots/`
  - `www_sifreolusturucu_com_desktop.png` (1920x1080), `..._laptop.png`, `..._tablet.png`, `..._mobile.png` (375x812, DPR 2)
  - Tam sayfa: `screenshots/full/www_sifreolusturucu_com_desktop.png` (1920x7619), `screenshots/full/www_sifreolusturucu_com_mobile.png`

## Özet

Ekranın üstü çok iyi: H1, açıklama ve şifre üreticinin tamamı (şifre alanı, "Kopyala" düğmesi, yenile, uzunluk kaydırıcısı, karakter seçenekleri) hem masaüstünde hem 375 px mobilde ilk ekranda, kaydırmadan görünüyor. Yerleşim tablet (768) ve dizüstünde temiz. Tek gerçek yerleşim hatası: 375 px ve altı genişliklerde "Bir parolayı güçlü yapan nedir?" bölümündeki üç sütun taşıyor ve "Benzersizlik" etiketi kırpılıyor. Diğer bulgular dokunma hedefi boyutu ve onay kutusu kontrastı gibi düşük öncelikli konular.

## Ekranın üstü (above-the-fold)

| Kontrol | Masaüstü 1920x1080 | Mobil 375x812 |
|---|---|---|
| H1 ("Şifre Oluşturucu") görünür | Evet (y≈235) | Evet |
| Ana eylem (şifre alanı + "Kopyala") görünür | Evet (y≈383) | Evet (y≈390; kopyala ikon düğmesine dönüşüyor) |
| Seçenekler (uzunluk, ABC/abc/123/#$&) görünür | Evet (y≈550'ye kadar) | Evet (~565 px'e kadar) |
| Hero görseli | Satır içi SVG yaylar (dekoratif, `aria-hidden`), logo SVG header'da | Aynı |
| Şifre alanı boş görünüyor mu | Hayır: açılış betiği şifreyi ayrıştırma sırasında dolduruyor | Hayır |
| Yükleme sırasında kayma | Gözlenmedi (şifre değeri hidrasyondan önce yazılıyor) | Gözlenmedi |

`analyze_visual.py` çıktısı `cta_visible: false` verdi: bu bir **yanlış negatif**. Betik yalnızca İngilizce `signup/contact/demo/Get Started` seçicilerine bakıyor; sayfanın asıl eylemi Türkçe "Kopyala" düğmesi ve ekranın üstünde görünüyor. Aynı çıktıdaki `horizontal_scroll: true` ise kısmen doğru bir sinyal (bkz. V1).

## Neler iyi

- `<meta name="viewport" content="width=device-width, initial-scale=1">` var; taban yazı boyutu 16 px.
- 375 / 768 / 1366 / 1920 genişliklerinde örtüşen öğe ve metin taşması yok (V1 dışında). Tablet düzeni (768) temiz.
- Yatay kaydırma pratikte yok: 375 px'te `scrollLeft` 0'da kalıyor (gövdede `overflow-x: hidden`); yine de taşan bir öğe var (V1).
- Hero metni ve şifre alanı yüksek kontrastlı (#343072 üzerine #F5F5F5: 10,6:1). Gövde paragraf rengi `#6b5c8b` beyaz üzerinde 5,95:1 (AA geçer).
- Hareket / yer değiştirme sorunu yok: yazı tipleri önceden yükleniyor (`app.html` 8 `preload`), şifre alanı ön-betikle dolduruluyor.
- Erişilebilirlik temeli sağlam: tüm girdilerde `aria-label`, `aria-live` güç etiketi, `aria-expanded` olan akordiyon düğmeleri, onay kutuları için `:focus-visible` çerçevesi (`app.css:322`).
- Pop-up, çerez bandı ya da araya giren öğe yok; ekranın üstünü kapatan bir şey yok.

## Bulgular

### V1 · Medium · 375 px ve altında "Bir parolayı güçlü yapan nedir?" sütunları taşıyor, "Benzersizlik" kırpılıyor
- Kanıt: 375 px'te üç sütun `16-104`, `136-245`, `277-382` aralıklarında; görüntü alanı 375 px, yani üçüncü sütun 7 px taşıyor ve etiket "Benzersizli..." olarak kesiliyor (ekran görüntüsü alındı, gövde `overflow-x:hidden` taşmayı sadece gizliyor). 360 px'te taşma 22 px (sağ kenar 382 > 360). Neden: `StrengthPillars.svelte:6` içinde `gap-8` (32 px x 2) + üç sütunun toplam genişliği 303 px = 367 px > 343 px kullanılabilir alan. Playwright'in `horizontal_scroll: true` sonucu da bunu yansıtıyor.
- DOM deneyiyle doğrulanan çözüm (360 px'te): satır aralığını `gap-2` (8 px) ve etiketleri `text-base` (16 px) yapınca sağ kenar 344 px (satır sınırı 344) ve 375 px'te rahat sığıyor. 320 px'te hâlâ sığmaz; o genişlik için etiketleri `text-sm` yapın veya satırı 3 sütunlu `grid grid-cols-3` ile düzenleyin.
- Öneri:
  ```svelte
  <!-- StrengthPillars.svelte:6 -->
  <div class="flex w-full items-start justify-between gap-8 px-[295px] max-[1024px]:px-0 max-[640px]:gap-2">
  <!-- etiket span'ları (satır 34, 66, 103) -->
  class="... text-lg max-[420px]:text-base max-[340px]:text-sm ..."
  ```
  Değişikliği 320, 360, 375, 390, 414 px'te deneyin (yalnızca 360 ve 375 canlıda ölçüldü).
- Dosya: `src/lib/components/StrengthPillars.svelte:6,34,66,103`

### V2 · Low · Dokunma hedefleri 44-48 px altında
- Kanıt (375 px ölçümü): "-" / "+" uzunluk düğmeleri 34x32 px; karakter seçenekleri etiketleri 54-64x24 px (onay kutusunun kendisi 24x24); uzunluk kaydırıcısı 14 px yüksekliğinde (başparmak yaklaşık 32 px); paragraf içi bağlantılar (Passbolt / Lastpass / Bitwarden) 24 px yüksekliğinde; alt bilgi bağlantıları 20-21 px. WCAG 2.2 AA 2.5.8 (24x24) çoğunlukla karşılanıyor, ancak görsel analiz kılavuzundaki 48 px hedefinin altında; ürünün tüm işlevi bu kontroller.
- Öneri: Mobilde "-" / "+" düğmelerine `min-h-11 min-w-11` (44 px), onay kutusu etiketlerine `min-h-11` (dikey dolgu) ve kaydırıcıya `py-3` verin; alt bilgi bağlantılarına dikey dolgu ekleyin. Görsel boyutu büyütmeden dolgu ile alan genişletilebilir.
- Dosya: `src/lib/components/PasswordGenerator.svelte:393,413,429`, `src/app.css:300-340` (`.checkbox-label`), `src/lib/components/SiteFooter.svelte`

### V3 · Low · Onay kutusu ve işaret kontrastı WCAG 1.4.11 (3:1) altında
- Kanıt: `.checkbox-custom` kenarlığı `#d5dfff` beyaz üzerinde 1,33:1; işaretli durumda onay işareti `#8c85ff` / dolgu `#d5dfff` = 2,29:1. İşaretli ve işaretsiz durumu ayırt etmek zor (özellikle düşük parlaklık ekranlarda); bu, ürünün ana seçenekleri.
- Öneri: Kenarlık `var(--bg-primary-dark)` (#8c85ff, beyaz üzerinde 3,04:1), işaret rengi `var(--primary)` (#343072). Kaydırıcı başparmak halkası zaten #8c85ff (3,04:1), uyumlu.
- Dosya: `src/app.css:327-352`

### V4 · Low · Paragrafta elle `<br />` ve yetim sözcükler
- Kanıt: `+page.svelte:54` "...büyük ve küçük harfler, `<br />` rakamlar ve semboller..." 375 px'te "harfler," tek başına bir satıra düşüyor (ekran görüntüsü); tablette (768) hero paragrafında "başla" tek sözcük satırı. Masaüstünde sorun yok.
- Öneri: `<br />` kaldırın ve paragraflara `text-wrap: balance` (Tailwind `text-balance`) ya da `text-pretty` uygulayın.
- Dosya: `src/routes/+page.svelte:54`, `src/lib/components/PasswordGenerator.svelte:303-313`

### V5 · Info · Mobilde dekoratif halkalar paragraf metninin üzerinden geçiyor
- Kanıt: 375 px ekran görüntüsünde hero halkasından bir yay "Şifreler Oluşturun. Hemen şifre" satırının üstünden geçiyor. Çok düşük opaklık (0,16 gradyan) olduğu için okunabilirliği bozmuyor; kozmetik.
- Dosya: `src/lib/components/PasswordGenerator.svelte:270-295`

### V6 · Info · 16 SSS yanıtı varsayılan açık: sayfa masaüstünde 7.619 px
- Kanıt: tam sayfa ekran görüntüsü 1920x7619; SSS bölümü sayfanın yaklaşık yarısı. Kod yorumu bunun bilerek yapıldığını söylüyor (.NET sürümünden miras; JS'siz ziyaretçi / tarayıcı için içerik görünür kalsın). Kapalı akordiyon içeriği de Google tarafından dizinlenir, yani SEO için zorunlu değil.
- Öneri (isteğe bağlı UX): ilk 3-4 yanıtı açık bırakıp kalanını kapatmak sayfayı kısaltır; bu bir tasarım tercihi, SEO riski değil.
- Dosya: `src/lib/components/FaqAccordion.svelte:4-11`

### V7 · Info · Logo ile H1 aynı metni tekrarlıyor
- Kanıt: header'da "Şifre Oluşturucu" logosu, hemen altında H1 "Şifre Oluşturucu", hero paragrafının ilk sözcükleri de aynı ve kendi kendine bağlantılı (`#sifre-olusturucu`). Marka vurgusu için sorun değil; H1'e "Güvenli" gibi bir niteleyici eklemek on-page tarafında bir seçenek (bu görsel analizin kapsamı dışında).

## Yapılmayanlar / sınırlar

- Dizüstü (1366x768) ekran görüntüsü alındı fakat ayrıca ölçüm yapılmadı; düzenin masaüstü ve tablet ile aynı davrandığı görüldü.
- 320, 390 ve 414 px genişlikleri ölçülmedi; V1 için çözümün 320 px'te yeterliliği hesapla öngörüldü, canlı denenmedi.
- LCP ve CLS değerleri bu dilimde ölçülmedi (performans bulgularına bakın).
- Erişilebilirlik ağacı (`--a11y-tree`) alınmadı; ARIA / odak değerlendirmesi kaynak koda ve DOM ölçümüne dayanıyor.

## Kaynak dosya özeti

| Değişiklik | Dosya |
|---|---|
| Sütun taşması: `gap`, etiket boyutu (V1) | `src/lib/components/StrengthPillars.svelte:6,34,66,103` |
| Dokunma hedefleri (V2) | `src/lib/components/PasswordGenerator.svelte:393,413,429`, `src/app.css:300-340` |
| Onay kutusu kontrastı (V3) | `src/app.css:327-352` |
| `<br />` / metin sarma (V4) | `src/routes/+page.svelte:54`, `src/lib/components/PasswordGenerator.svelte:303-313` |
