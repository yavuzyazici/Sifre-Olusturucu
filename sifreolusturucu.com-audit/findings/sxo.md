# Arama Deneyimi (SXO) — sifreolusturucu.com

- **Hedef URL:** https://www.sifreolusturucu.com/
- **Hedef anahtar kelime:** "şifre oluşturucu" (title + H1 kesişimi); ikincil: "güçlü şifre oluşturucu", "rastgele şifre oluşturucu", "parola oluşturucu", "güvenli şifre oluştur", "sifre olusturucu"
- **Veri:** `raw/render.json` (canlı sayfa) + `parse_html.py`; SERP için WebSearch (4 sorgu) + 3 rakip sayfa incelemesi (WebFetch)
- **Bu puan "SXO Gap Score"dur; SEO Health Score'dan ayrıdır.** Puanlar sezgiseldir, Google'ın iç sinyali değildir.

## SXO Gap Score: 56/100

## Neler iyi
- **Sayfa tipi SERP ile uyumlu:** Araç ekranın üstünde, sayfa açılır açılmaz kullanılabilir şifre hazır, kayıt duvarı yok.
- Kopyala butonu, bildirim (toast), uzunluk kaydırıcısı + / − butonları, karakter türü seçimi; tercihler hatırlanıyor (localStorage).
- "Tarayıcında üretilir, hiçbir yere gönderilmez" rozeti, rakiplerin en çok vurguladığı güven mesajını ekranın üstünde veriyor.
- Hareket azaltma tercihine (prefers-reduced-motion) ve arka plan sekmesine duyarlı animasyon; erişilebilir etiketler (aria-label, aria-live).
- Varsayılan 18 karakter/tüm türler ≈ 117 bit — iyi bir varsayılan.

---

## 1. SERP Görünümü
| # | Sonuç | Sayfa tipi | Not |
|---|---|---|---|
| 1 | expressvpn.com/tr/password-generator | Tool | Benzer karakterleri hariç tut, çoklu üretim, kırılma süresi tahmini, çevrimdışı sürüm, ~1.000–1.200 kelime |
| 2 | proton.me/tr/pass/password-generator | Tool | "Rastgele / Hatırlanabilir" mod, varsayılan 16, güç + kırılma süresi, ~900–1.000 kelime |
| 3 | hemenhesap.com/hesap/sifre-olusturucu | Tool | 8–64 karakter, **entropi (bit)**, "Kısa Cevap", "Nasıl çalışır?", ağ sekmesiyle doğrulama ipucu, yöntem + KVKK sayfası, "Son güncelleme" tarihi, ~2.500 kelime |
| 4 | codaone.ai/tr/password-generator | Tool | Web Crypto API, entropi, toplu üretim, HIBP yönlendirmesi |
| 5 | coddy.tech/tools/tr/password-generator | Tool | Tarayıcıda üretim, "semboller değil uzunluk önemli" vurgusu |
| 6 | dnsrobot.net/tr/password-generator | Tool | — |
| 7 | internetpasoapaso.com/tr/kontra-jenerator | Tool | Genel tanıtım metni |
| 8 | poyo.ai/tr/free-tools/password-generator | Tool | 8–64 karakter + 4 kelimelik parola öbeği |
| 9 | appmaster.io/tr/blog/… | Blog (liste) | "En iyi çevrimiçi şifre oluşturucular" |
| 10 | apps.apple.com (sifre.net), tamindir.com | Ürün/uygulama indirme, rehber | Mobil/masaüstü alternatifler; Tamindir "12–16 karakter" rehberi |

- **Baskın tip:** Tool / Interactive — "şifre oluşturucu" sorgusunda ~%67 (9 sonuçtan 6'sı) → **güçlü konsensüs**; ilgili sorgularda da aynı.
- **İçerik derinliği normu:** Araç + 900–2.500 kelime destekleyici içerik (nasıl çalışır, kaç karakter, SSS).
- **Ortak özellik beklentisi:** tarayıcıda üretim beyanı, uzunluk + karakter türleri, **güç göstergesi (entropi/bit veya kırılma süresi)**, **hatırlanabilir/kelime tabanlı mod**, benzer karakterleri hariç tutma, çoklu üretim.
- **Şema beklentisi:** WebApplication/SoftwareApplication (FAQ/HowTo dikkate alınmadı).
- **SERP özellikleri:** Doğrulanamadı (bkz. Sınırlamalar).

## 2. Sayfa Tipi Uyumu
- **Sayfanız:** Tool / Interactive
- **SERP beklentisi:** Tool / Interactive
- **Karar:** **ALIGNED (uyumlu)** — tip uyumsuzluğu yok. Açık, sıralama farkının sayfa tipinden değil **özellik eşitliği (güç ölçümü, hatırlanabilir mod), güven katmanı ve içerik doğruluğu/derinliğinden** kaynaklandığıdır.

## 3. Kullanıcı Hikâyeleri (SERP sinyallerinden)
1. **Kayıt sırasındaki kullanıcı** olarak, *anında güçlü bir şifre üretip kopyalamak* istiyorum, çünkü *uğraşmak istemiyorum*, ama *bazı siteler belirli sembolleri veya uzunluğu kabul etmiyor.* — Sinyal: ExpressVPN "benzer karakterleri hariç tut", Coddy "bazı sistemler sembol kabul etmez", hemenhesap SSS "Sembol kabul etmeyen siteler".
2. **Gizliliğe şüpheyle yaklaşan kullanıcı** olarak, *şifrenin kaydedilmediğinden emin olmak* istiyorum, çünkü *bir web sitesinden şifre almak riskli geliyor*, ama *sitede bunu kanıtlayan bir açıklama veya gizlilik politikası yok.* — Sinyal: tüm rakiplerin "cihazınızda üretilir" vurgusu; hemenhesap ağ sekmesi ipucu ve KVKK sayfası; ExpressVPN çevrimdışı sürüm.
3. **Ana parola / bilgisayar şifresi arayan kullanıcı** olarak, *hatırlayabileceğim ama güçlü bir parola* istiyorum, çünkü *bunu her gün elle yazacağım*, ama *rastgele karakter dizileri akılda kalmıyor.* — Sinyal: Proton "Hatırlanabilir" modu, poyo 4 kelimelik parola öbeği.
4. **Bilgi arayan kullanıcı** olarak, *şifrenin kaç karakter olması gerektiğini ve güçlü olup olmadığını* öğrenmek istiyorum, çünkü *hesabımın kırılmasından korkuyorum*, ama *kaynaklar 8, 10, 12, 16 diye farklı rakamlar veriyor.* — Sinyal: "şifre kaç karakter olmalı" sorgusu; hemenhesap "Kısa Cevap" + entropi; Tamindir "12–16 karakter"; ExpressVPN/Proton kırılma süresi.
5. **Teknik kullanıcı / geliştirici** olarak, *şifrenin gerçekten kriptografik olarak rastgele olduğunu doğrulamak ve gücü bit cinsinden görmek* istiyorum, ama *sayfa yöntemi açıklamıyor ve güç etiketi yalnızca uzunluğa bakıyor.* — Sinyal: Coda One "Web Crypto API" + entropi, hemenhesap "crypto.getRandomValues, Fisher-Yates".

## 4. Boşluk Analizi (SXO Gap Score: 56/100)
| Boyut | Puan | Kanıt |
|---|---|---|
| Sayfa tipi | 14/15 | Araç ekranın üstünde, işlevsel, kayıt yok |
| İçerik derinliği | 8/15 | ~850 kelime (rakip aralığında) ama tekrarlı; "nasıl çalışır", entropi, parola öbeği, 2FA/geçiş anahtarı yok; yanlış tavsiyeler (bkz. `content.md`) |
| UX sinyalleri | 10/15 | Kopyala/yenile net; ama güç göstergesi yanıltıcı (12 rakam = "Çok güçlü"), minimum uzunluk 1, hatırlanabilir mod ve "benzer karakterleri hariç tut" yok, hero metninde siz/sen karışık |
| Şema | 9/15 | SoftwareApplication + WebPage + Organization + FAQPage var; `dateModified` yok, `priceCurrency: USD`, `applicationCategory: "Utility"` (ayrıntı şema bölümünde) |
| Medya | 7/15 | 6 stok tarzı illüstrasyon; bilgi taşıyan görsel (entropi grafiği, doğrulama ekran görüntüsü) yok |
| Otorite | 5/15 | Footer'da geliştirici + GitHub; biyografi, kaynak (NIST), gizlilik/KVKK, iletişim yok — rakiplerde marka (Proton, ExpressVPN) veya yöntem + KVKK sayfası (hemenhesap) var |
| Güncellik | 3/10 | Görünür tarih yok; hemenhesap "Son güncelleme: 10 Haziran 2026" gösteriyor |

## 5. Persona Puanları
| Persona | İlgililik | Netlik | Güven | Eylem | Toplam |
|---|---|---|---|---|---|
| Hatırlanabilir Parola Arayan | 8 | 10 | 10 | 6 | **34** |
| Bilgi Arayan ("kaç karakter?") | 16 | 13 | 8 | 14 | **51** |
| Teknik Kullanıcı / Geliştirici | 13 | 15 | 16 | 12 | **56** |
| Gizlilik Şüphecisi | 18 | 17 | 12 | 12 | **59** |
| Hızlı Üretici (kayıt anında) | 23 | 24 | 18 | 22 | **87** |

**En zayıftan başlayarak:**
- **Hatırlanabilir Parola Arayan (34)** — Rol: ana parola/bilgisayar şifresi belirleyen kullanıcı; aşama: değerlendirme. Sayfa bu ihtiyaca yalnızca *yanlış* bir tavsiyeyle ("anlamlı kelimeler", "BüyükElma3!") yanıt veriyor. → Araca "Rastgele / Hatırlanabilir (kelime)" sekmesi ekleyin: 4–8 kelime, ayraç seçimi (-, ., boşluk), "büyük harf ekle", "rakam ekle"; Türkçe kelime listesi kullanılacaksa ASCII-dışı karakterler (ş, ğ, ı) için "yalnızca İngilizce klavye karakterleri" seçeneği. Altında H2 "Hatırlanabilir Şifre: Parola Öbeği (Passphrase)".
- **Bilgi Arayan (51)** — Cevap sayfada dağınık ve çelişkili (10 karakter / 8-10 / araç 18). → Aracın hemen altına "Kısa cevap: tek başına kullanılan şifrelerde en az 15, önemli hesaplarda 16+ karakter (NIST SP 800-63B-4)" kutusu ve uzunluk–entropi tablosu (`content.md` Bulgu 5); periyodik değiştirme tavsiyesini kaldırın; kaynak ve "Son güncelleme" tarihi.
- **Teknik Kullanıcı (56)** — Güç etiketini entropiye dayandırın ve bit değerini gösterin ("Çok güçlü · 117 bit"); "Benzer karakterleri hariç tut (0 O l 1 I)" ve özel sembol kümesi seçeneği; "Nasıl çalışır?" bölümünde `crypto.getRandomValues` + modülo sapması açıklaması ve GitHub'daki `src/lib/password.ts` bağlantısı; isteğe bağlı "5 şifre üret" (çoklu üretim).
- **Gizlilik Şüphecisi (59)** — Rozetin yanına "Nasıl doğrularım?" bağlantısı (Ağ sekmesi ipucu); `/gizlilik` sayfası (Google Analytics ve localStorage açıklaması, KVKK); GitHub bağlantısını footer'dan aracın yakınına taşıyın; "tamamen güvenlidir" yerine doğrulanabilir maddeler.
- **Hızlı Üretici (87)** — Zaten iyi. Küçük iyileştirmeler: minimum uzunluğu 8'e çekin; "Site sembol kabul etmiyor mu? Sembolleri kapatıp uzunluğu artırın" ipucu; kopyalama sonrası "Bu şifreyi şifre yöneticinize kaydedin" önerisi.

## 6. Öncelikli Eylemler
| # | Eylem | Önem | Dosya |
|---|---|---|---|
| 1 | Güç göstergesini entropi tabanlı yapın, bit değerini gösterin; min. uzunluk 8 | High | `src/lib/password.ts`, `src/app.html` (açılış betiğindeki kopya), `src/lib/components/PasswordGenerator.svelte` |
| 2 | Yanlış/eski güvenlik tavsiyelerini düzeltin (periyodik değiştirme, "P@ssw0rd123!", "BüyükElma3!", "A1b2C3", "en az 10 karakter") | High | `src/lib/data/faq.ts`, `src/lib/data/sections.ts`, `src/routes/+page.svelte` |
| 3 | Güven katmanı: "Şifre Oluşturucu Nasıl Çalışır?" bölümü + `/gizlilik` + `/hakkinda` + footer bağlantıları | High | `src/routes/+page.svelte`, yeni `src/routes/gizlilik/+page.svelte`, `src/lib/components/SiteFooter.svelte`, `src/routes/sitemap.xml/+server.ts` |
| 4 | "Hatırlanabilir (kelime tabanlı)" mod + parola öbeği içeriği | Medium | `src/lib/password.ts`, `src/lib/components/PasswordGenerator.svelte`, `src/lib/data/sections.ts` |
| 5 | "Kısa cevap" + uzunluk–entropi tablosu aracın hemen altında | Medium | `src/routes/+page.svelte` |
| 6 | "Benzer karakterleri hariç tut" ve özel sembol kümesi seçenekleri | Low | `src/lib/password.ts`, `src/lib/components/PasswordGenerator.svelte` |
| 7 | "Son güncelleme" tarihi + `dateModified` | Low | `src/routes/+page.svelte`, `src/lib/data/structuredData.ts` |
| 8 | Hero metni ve rozette tek hitap ("siz"), hero'daki kendine bağlantıyı kaldırma | Low | `src/lib/components/PasswordGenerator.svelte` |

**Önerilen bölüm sırası (aracın altı):** Kısa cevap + entropi tablosu → Şifre Oluşturucu Nasıl Çalışır? → Bir Parolayı Güçlü Yapan Nedir? (uzunluk / rastgelelik / benzersizlik) → Hatırlanabilir Şifre: Parola Öbeği → Güçlü Şifre Tek Başına Yetmez (2FA, geçiş anahtarı, şifre yöneticisi, sızıntı kontrolü) → SSS → Bu Aracı Kim Geliştirdi? + Son güncelleme.

**İlgili beceriler:** E-E-A-T derin analizi → `content.md`; şema tipi/özellikleri → `/seo schema`; görsel optimizasyonu → `/seo images`.

## 7. Sınırlamalar
- WebSearch yalnızca ABD konumlu sonuç döndürüyor; **google.com.tr Türkçe SERP'i, sıralamalar, PAA soruları, reklamlar, AI Overview/AI Mode varlığı ve ilgili aramalar doğrulanamadı**. Sonuç listesi Google sıralamasıyla birebir olmayabilir. sifreolusturucu.com bu sorgularda listelenmedi; bu, Türkiye sıralaması hakkında bir kanıt değildir.
- Personalar PAA/reklam metinleri yerine rakip sayfa içerikleri ve sorgu varyasyonlarından türetildi.
- DataForSEO / Search Console verisi yok: arama hacmi, tıklama oranı ve gerçek sorgu dağılımı bilinmiyor. Title/meta önerilerinin etkisi Search Console'da (sorgu: "şifre oluşturucu", "sifre olusturucu", "parola oluşturucu") izlenmeli.
- Rakip sayfa ayrıntıları WebFetch özetlerine dayanıyor (kelime sayıları tahmini).
- Mobil yerleşim ve Core Web Vitals bu bölümde ölçülmedi (performans/teknik bölümlerine bakın).
- Wireframe (IST/SOLL) istenmediği için üretilmedi; `/seo sxo wireframe` ile istenebilir.
