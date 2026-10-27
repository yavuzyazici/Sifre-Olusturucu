# İçerik Kalitesi ve E-E-A-T — sifreolusturucu.com

- **Denetlenen URL:** https://www.sifreolusturucu.com/ (canlı, 2026-10-27; `raw/render.json`, `mode_used: raw`, SPA değil)
- **Kaynak dosyalar:** `src/routes/+page.svelte`, `src/lib/data/sections.ts`, `src/lib/data/faq.ts`, `src/lib/data/structuredData.ts`, `src/lib/password.ts`, `src/app.html`, `src/lib/components/*.svelte`
- **Araçlar:** `parse_html.py` (850 kelime), `content_quality.py`, `metadata_template.py`, Ateşman okunabilirlik (elle hesaplandı)
- **Not:** Buradaki puanlar Claude SEO'nun **sezgisel (heuristic)** modelidir; Google'ın iç sıralama sinyalleri değildir. Google E-E-A-T için sayısal ağırlık yayımlamaz, yalnızca "güven en önemlisidir" der.

## İçerik Kalitesi Puanı: 42/100

| Bileşen | Puan | Not |
|---|---|---|
| E-E-A-T | 35/100 | Ayrıntı aşağıda |
| Kapsam / derinlik | 55/100 | 850 kelime (ana sayfa alt sınırı 500 aşılmış) ama genel, tekrarlı; "nasıl çalışır", parola öbeği, entropi, 2FA/geçiş anahtarı eksik |
| Doğruluk (güvenlik tavsiyeleri) | 25/100 | NIST SP 800-63B-4 ile çelişen 5+ ifade, zayıf örnek şifreler "güvenli" diye sunulmuş |
| Okunabilirlik | 70/100 | Ateşman ≈ 58 ("orta güçlükte"), ort. cümle 11,7 kelime; kısa paragraflar |
| AI alıntılanabilirlik | 35/100 | Ayrıntı aşağıda |

### E-E-A-T Dökümü (toplam 35/100 — "Zayıf" bandı, 30–49)

| Faktör | Puan | Temel sinyaller |
|---|---|---|
| Experience (Deneyim) | 6/20 | Gerçek, çalışan bir araç ve açık kaynak kod var (birinci elden ürün). Ama sayfada hiçbir birinci el anlatım, yöntem açıklaması, ekran görüntüsü yok; görseller stok tarzı illüstrasyon. Koddaki gerçek uzmanlık (crypto.getRandomValues + modülo sapmasını önleyen reddetme örneklemesi) sayfada **hiç anlatılmıyor**. |
| Expertise (Uzmanlık) | 8/25 | Yazar bilgisi/uzmanlığı yok; içerik yüzeysel ve birden fazla **teknik olarak yanlış/eski** tavsiye içeriyor (aşağıda). Kaynak gösterimi sıfır. |
| Authoritativeness (Otorite) | 7/25 | Footer'da geliştirici adı + kişisel site, GitHub bağlantısı, Organization `sameAs`. NIST/USOM gibi otoritelere atıf yok, dış tanınırlık sinyali görünmüyor. |
| Trustworthiness (Güven) | 14/30 | Artı: HTTPS, güvenlik başlıkları, "Tarayıcında üretilir, hiçbir yere gönderilmez" rozeti, reklam yok, açık kaynak. Eksi: gizlilik politikası / çerez-KVKK aydınlatması yok (sayfada Google Analytics çalışıyor), iletişim ve hakkında sayfası yok, tarih yok, "tamamen güvenlidir" gibi mutlak iddialar, güç göstergesi yanıltıcı. |

**Who / How / Why testi:** *Who* — yalnızca footer'da isim, biyografi yok (zayıf). *How* — üretim yöntemi sayfada açıklanmıyor (zayıf; oysa kodda güçlü). *Why* — gerçekten yardım amaçlı bir araç (iyi). Konu güvenlik tavsiyesi olduğu için (hesap ele geçirme → finansal zarar) YMYL'e yakın değerlendirilmeli; doğruluk çıtası yüksek.

### AI Alıntılanabilirlik (AI Citation Readiness): 35/100
- (+) Soru-cevap formatı, cevap-önce yapı, düzgün H1→H2→H3 hiyerarşisi.
- (−) Alıntılanabilir somut veri yok (bit/entropi tablosu, karakter sayısı önerisinin kaynağı), tablo/liste yok, kaynak gösterimi yok, tarih yok.
- (−) Yanlış tavsiyeler (periyodik değiştirme, "BüyükElma3!" güvenli) yapay zekâ özetlerinde alıntılanma şansını düşürür ve marka için risk oluşturur.

## Neler iyi
- Araç ekranın üstünde, sayfa açılır açılmaz şifre hazır (SSR + açılış betiği); kopyala butonu ve bildirim net.
- Kod kalitesi güven için güçlü bir hikâye: `crypto.getRandomValues`, modülo sapması olmadan eşit dağılım, sunucuya hiçbir şey gönderilmiyor (`src/lib/password.ts`). Varsayılan uzunluk 18 — sayfadaki metinden daha doğru bir tavsiye.
- Açık kaynak (GitHub) ve geliştirici adı görünür; reklam yok.
- 850 kelime; ana sayfa için kapsam alt sınırının (500) üzerinde. Kısa cümleler, okunabilir dil.
- SSS tek kaynaktan (`faq.ts`) hem akordiyona hem şemaya besleniyor, cevaplar varsayılan açık (JS'siz görünür).
- `metadata_template.py`: şablon/kopya metadata riski **düşük**.
- Anahtar kelime kullanımı doğal: "şifre oluşturucu" ilk 100 kelimede, H1'de ve title'da; aşırı tekrar yok.

---

## Bulgular

### 1. Güvenlik tavsiyelerinde güncel olmayan ve yanlış bilgiler (NIST SP 800-63B-4 ile çelişki)
- **Önem:** High
- **Kanıt (sayfadaki metin → sorun):**
  1. `faq.ts` › "Güvenli Bir Şifre Nasıl Oluşturulur?": *"Şifrenizi sık sık değiştirin"* → NIST SP 800-63B-4 §3.1.1.2: doğrulayıcılar "SHALL NOT require subscribers to change passwords periodically"; değişiklik yalnızca ele geçirilme kanıtı olduğunda zorunlu. Periyodik değiştirme, kullanıcıları tahmin edilebilir varyasyonlara (Sifre1 → Sifre2) iter.
  2. `sections.ts` › "Karmaşıklık: Harflerden Sayılara…": *"P@ssw0rd123!" gibi bir şifre … çok daha güvenlidir* → "password"ün leet-speak + sayı + sembol varyasyonu; kırma araçlarının kural setleri (ör. hashcat kuralları) bunu ilk denemelerde bulur ve sızıntı listelerinde yer alan türden bir kalıptır. Güçlü örnek olarak sunulması yanıltıcı.
  3. `sections.ts` › "Anlaşılabilirlik: Şifrenizi Anlamlı Hale Getirin": *"Rastgele kelimeler … yerine, anlamlı fakat tahmin edilmesi zor kelimeler"* ve *"BüyükElma3!" … hem hatırlanabilir hem de güvenlidir* → Tavsiye tersine çevrilmiş: güvenlik **rastgelelikten** gelir. "Büyük Elma" bilinen bir deyim (New York); "Kelime+Kelime+Rakam+!" en yaygın insan kalıbıdır. 11 karakter ve `ü` içerdiği için bazı sistemlerde/klavyelerde giriş sorunu da çıkarır.
  4. `faq.ts` › "6 Karakterli Şifre…": *"A1b2C3"* "karmaşık kombinasyon" olarak verilmiş → sıralı bir kalıp; 6 karakter rastgele olsa bile en fazla ~36 bit (62'lik havuz). NIST: tek faktörde en az 15, MFA içinde en az 8 karakter.
  5. "En az 10 karakter" (sayfa giriş paragrafı `+page.svelte`, `sections.ts` blok 1, `faq.ts` "Güvenli Bir Şifre…", "Güçlü Bir Şifre İçin Gereklilikler…") ve "en az 8-10 karakter" (`faq.ts` "Şifre Nasıl Hazırlanır?") → NIST SP 800-63B-4: tek başına kullanılan şifrelerde **en az 15 karakter**. Sitenin kendi aracı varsayılan olarak 18 üretiyor; metin araçtan daha zayıf bir hedef veriyor.
  6. Karakter türü zorunluluğu vurgusu (5+ yerde "büyük ve küçük harfler, rakamlar ve semboller içermelidir") → NIST: "SHALL NOT impose other composition rules". Rastgele üretimde karakter türleri entropiyi artırır, ama belirleyici olan **uzunluk + rastgelelik**tir; "içermelidir" kesinliği yanlış yönlendirir.
  7. Yayımlanmış örnek şifreler ("G4t$!k1p&L9m^7sW", "A1b@C2d#") uyarısız → İnternette yayımlanan her şifre artık sözlükte sayılmalı; "bunu kullanmayın" uyarısı yok.
- **Öneri:** Tüm metinleri tek bir doğru ilkeye hizalayın: *"Rastgele üretilmiş, en az 15 (tercihen 16+) karakter, her hesapta farklı, bir şifre yöneticisinde saklanan şifre; yalnızca sızıntı şüphesinde değiştirin."* Somut değişiklikler:
  - `faq.ts` "Güvenli Bir Şifre Nasıl Oluşturulur?" cevabı: *"Güvenli bir şifre için en az 15, tercihen 16 veya daha fazla karakterlik, rastgele üretilmiş bir şifre kullanın ve her hesap için farklı bir şifre seçin. Şifrenizi belirli aralıklarla değiştirmeniz gerekmez; yalnızca sızdırıldığından şüphelendiğinizde hemen değiştirin."*
  - `sections.ts` "P@ssw0rd123!" cümlesini şununla değiştirin: *"'P@ssw0rd123!' gibi harf yerine sembol koyma (leet) hileleri saldırganların ilk denediği kalıplardır; gerçek güç, uzunluk ve rastgelelikten gelir."*
  - `sections.ts` "Anlaşılabilirlik" bloğunu "Parola Öbeği" bloğuyla değiştirin (bkz. Bulgu 5).
  - `faq.ts` "6 Karakterli…" ve "8 Karakterli…": sistem kısa şifre zorunlu tutuyorsa aracı kullanmayı, mümkünse daha uzun şifre seçmeyi ve 2FA'yı açmayı önerin; sabit örnek şifreleri kaldırın veya "Bu örneği kullanmayın, yayımlanmış bir şifredir" uyarısı ekleyin.
  - "en az 10 karakter" ve "8-10 karakter" geçen tüm yerleri "en az 15 karakter (tercihen 16+)" yapın.
  - "…içermelidir" ifadelerini "…içermesi entropiyi artırır; ama en önemli etken uzunluktur" şeklinde yumuşatın.
  - Kaynak verin: NIST SP 800-63B-4 (https://pages.nist.gov/800-63-4/sp800-63b.html) — isteğe bağlı olarak bir Türkiye kaynağı (ör. USOM / Güvenli İnternet Merkezi) ekleyin.
- **Dosyalar:** `src/lib/data/faq.ts`, `src/lib/data/sections.ts`, `src/routes/+page.svelte` (giriş paragrafı)

### 2. Şifre gücü göstergesi yalnızca uzunluğa bakıyor — araç yanıltıcı sonuç veriyor
- **Önem:** High
- **Kanıt:** `calculateSecurityScore(length)` (`src/lib/password.ts`) ve `app.html`'deki kopyası, karakter havuzunu hiç hesaba katmıyor: 12+ karakter her durumda "Çok güçlü". Yalnızca rakam seçili 12 karakter ≈ 39,9 bit iken, dört tür seçili 12 karakter ≈ 77,9 bit — ikisi de "Çok güçlü" etiketi alıyor. 10–11 karakter "Güçlü" (NIST'in 15 alt sınırının altında). Ayrıca `MIN_LENGTH = 1`.
- **Öneri:** Gücü entropiyle hesaplayın: `bit = uzunluk × log2(havuz boyutu)` (havuz: büyük 26, küçük 26, rakam 10, sembol 28 → tümü 90). Örnek eşikler: <40 bit "Çok zayıf", 40–59 "Zayıf", 60–79 "Orta", 80–99 "Güçlü", ≥100 "Çok güçlü" (16 karakter/tüm türler ≈ 104 bit; varsayılan 18 ≈ 117 bit). Etiketin yanına bit değerini yazın ("Şifre gücü: Çok güçlü · 117 bit"). Minimum uzunluğu 8'e çekin ya da 15 altında uyarı gösterin. Not: `app.html`'deki açılış betiğindeki kopya da aynı anda güncellenmeli (koddaki yorum bunu belirtiyor).
- **Dosyalar:** `src/lib/password.ts`, `src/app.html`, `src/lib/components/PasswordGenerator.svelte`

### 3. Güven sayfaları yok: gizlilik politikası / çerez-KVKK aydınlatması, hakkında, iletişim
- **Önem:** High
- **Kanıt:** Site tek URL (sitemap yalnızca `/`). `app.html` Google Analytics (gtag, çerezli) yüklüyor; sayfada bunun açıklaması, gizlilik politikası ya da çerez tercihi yok. SSS "Şifre Oluşturucumuzu Kullanmak Güvenli mi?" → *"tamamen güvenlidir… kaydedilmez"* diyor ama veri işleme beyanı yok. İletişim adresi yok.
- **Öneri:** 
  - `/gizlilik` sayfası: H1 "Gizlilik Politikası ve Çerez Aydınlatma Metni"; başlıklar: "Şifreleriniz Nerede Üretilir?", "Tarayıcınızda Saklanan Ayarlar (localStorage)", "Google Analytics ve Çerezler", "KVKK Kapsamındaki Haklarınız", "İletişim". (KVKK yükümlülükleri için hukuki görüş alınması önerilir.)
  - `/hakkinda` (veya ana sayfada bir bölüm): geliştirici biyografisi + yöntem.
  - Footer'a "Gizlilik", "Hakkında", "İletişim (e-posta)" bağlantıları; yeni sayfaları sitemap'e ekleyin.
- **Dosyalar:** yeni `src/routes/gizlilik/+page.svelte`, `src/routes/hakkinda/+page.svelte`; `src/lib/components/SiteFooter.svelte`; `src/routes/sitemap.xml/+server.ts`

### 4. "Nasıl çalışır?" anlatımı yok — sitenin en güçlü güven/uzmanlık kanıtı görünmüyor
- **Önem:** Medium
- **Kanıt:** Kodda CSPRNG + modülo sapması önleme var; sayfada yalnızca hero rozeti ("Tarayıcında üretilir, hiçbir yere gönderilmez") ve "Şifre Oluşturucular Ele Geçirilebilir mi?" altında belirsiz bir cevap. Rakipler (hemenhesap: "Nasıl çalışır?", ağ sekmesiyle doğrulama ipucu; ExpressVPN: çevrimdışı sürüm) bunu açıkça anlatıyor.
- **Öneri:** Aracın hemen altına ekleyin:
  - **H2 "Şifre Oluşturucu Nasıl Çalışır?"**
    - H3 "Şifreniz Yalnızca Tarayıcınızda Üretilir" — sunucuya istek gitmez; sayfa yüklendikten sonra internet bağlantısı kesilse de çalışır.
    - H3 "Kriptografik Rastgelelik: crypto.getRandomValues" — `Math.random` değil, işletim sisteminin güvenli rastgele sayı üreteci.
    - H3 "Her Karakter Eşit Olasılıkla Seçilir" — modülo sapmasının ne olduğu ve nasıl önlendiği (2–3 cümle).
    - H3 "Kendiniz Doğrulayın" — tarayıcı geliştirici araçlarında Ağ (Network) sekmesi; GitHub'daki `src/lib/password.ts` bağlantısı.
    - H3 "Tarayıcınızda Ne Saklanır?" — yalnızca uzunluk ve karakter türü tercihleri (localStorage); şifrenin kendisi saklanmaz.
- **Dosya:** `src/routes/+page.svelte` (yeni bölüm; içerik için `src/lib/data/sections.ts`'e yeni veri dizisi)

### 5. Konu kapsamında boşluklar (rakiplerin ve kullanıcı niyetinin kapsadığı başlıklar)
- **Önem:** Medium
- **Kanıt:** Sayfada "parola öbeği/passphrase", "entropi", "2FA" (yalnızca bir cümle), "geçiş anahtarı (passkey)", "sızıntı kontrolü", "şifre yöneticisi ana parolası", "yapay zekâya şifre ürettirme" yok. Proton ve poyo "hatırlanabilir/kelime tabanlı" mod sunuyor; hemenhesap entropi ve "Uzunluk mu Karmaşıklık mı?" başlıklarını işliyor.
- **Öneri (eklenecek başlıklar ve paragraf konuları):**
  - **H2 "Şifre Kaç Karakter Olmalı?"** — ilk cümle kısa cevap: *"Tek başına kullanılan şifrelerde en az 15 karakter; önemli hesaplar ve şifre yöneticisi ana parolası için 16–20+ karakter."* Altına tablo:

    | Uzunluk | Yalnızca rakam | Küçük harf | Harf + rakam | Tüm türler (90) |
    |---|---|---|---|---|
    | 8 | 26,6 bit | 37,6 bit | 47,6 bit | 51,9 bit |
    | 12 | 39,9 bit | 56,4 bit | 71,5 bit | 77,9 bit |
    | 16 | 53,2 bit | 75,2 bit | 95,3 bit | 103,9 bit |
    | 18 | 59,8 bit | 84,6 bit | 107,2 bit | 116,9 bit |
    | 20 | 66,4 bit | 94,0 bit | 119,1 bit | 129,8 bit |

    (Bu tablo sitenin kendi karakter havuzundan hesaplanmış birinci el veridir; AI özetleri için alıntılanabilir.)
  - **H2 "Hatırlanabilir Şifre: Parola Öbeği (Passphrase)"** — "Anlaşılabilirlik" bloğunun yerine: rastgele seçilmiş 5–6 kelime neden güçlü; kelimeleri sizin değil, zarın/rastgele üretecin seçmesi gerektiği; ana parola ve bilgisayar girişi için uygun olduğu.
  - **H2 "Güçlü Şifre Tek Başına Yetmez"** — H3 "İki Adımlı Doğrulama (2FA)", H3 "Geçiş Anahtarları (Passkey)", H3 "Şifre Yöneticisi Kullanın", H3 "Şifreniz Sızdı mı? Kontrol Edin" (Have I Been Pwned / k-anonimlik).
  - **SSS eklemeleri:** "Şifremi ne sıklıkla değiştirmeliyim?" (yalnızca sızıntı şüphesinde), "Site sembol kabul etmiyorsa ne yapmalıyım?" (sembolleri kapatıp uzunluğu artırın), "Yapay zekâ sohbet botuna şifre ürettirmek güvenli mi?" (dil modelleri kriptografik rastgele sayı üreteci değildir; ürettikleri şifreler tahmin edilebilir kalıplara kayabilir ve sohbet geçmişinde kalır), "Şifremin sızdırılıp sızdırılmadığını nasıl anlarım?".
- **Dosyalar:** `src/lib/data/sections.ts`, `src/lib/data/faq.ts`, `src/routes/+page.svelte`

### 6. Yazar/uzmanlık sinyalleri zayıf
- **Önem:** Medium
- **Kanıt:** Yalnızca footer'da "Geliştirici: Yavuz Selim Yazıcı" bağlantısı. Biyografi, rol, deneyim, neden geliştirildiği yok. `WebPage.author` Person şemasında yalnızca `name` + `url`.
- **Öneri:** Sayfa sonuna (SSS'den önce/sonra) kısa blok: **H2 "Bu Aracı Kim Geliştirdi?"** — 2–3 cümle: kim (yazılım geliştirici), hangi deneyimle (ör. web güvenliği/projeler), aracı neden yaptığı, kodun açık kaynak olduğu, "Son güncelleme: [tarih]". Person şemasına `jobTitle`, `sameAs` (GitHub profili, LinkedIn) ekleyin. Uydurma unvan/sertifika eklemeyin; yalnızca doğrulanabilir bilgi.
- **Dosyalar:** `src/routes/+page.svelte`, `src/lib/data/structuredData.ts`, `src/lib/components/SiteFooter.svelte`

### 7. Tekrarlayan ve genel (jenerik) içerik
- **Önem:** Medium
- **Kanıt:** `content_quality.py` HTML üzerinde **"repetitive"** bayrağı (repetition_score 39), metin üzerinde **"low-density"** (information_density 0,13). İki ayrı H3 aynı konuda: "Karmaşıklık: Harflerden Sayılara Her Şeyi Kullanın" ve "Karmaşıklık: Farklı Karakter Tiplerini Kullanın". "Büyük ve küçük harfler, rakamlar ve semboller" ifadesi 8+ kez geçiyor. H2 "Bir parolayı güçlü yapan nedir?" ile SSS "Bir Şifreyi Güvenli Yapan Nedir?" ve "Güçlü Bir Şifre İçin Gereklilikler Nelerdir?" neredeyse aynı cevabı veriyor. Giriş cümlesi: *"…çok önemli bir adımdır. Şifrenizin eşsiz olması çok önemlidir."*
- **Öneri:** "Karmaşıklık: Farklı Karakter Tiplerini Kullanın" bloğunu kaldırın (veya "Uzunluk mu Karmaşıklık mı?" adıyla entropi tablosuna bağlayan bir bloğa çevirin). "Bir Şifreyi Güvenli Yapan Nedir?" ve "Güçlü Bir Şifre İçin Gereklilikler Nelerdir?" SSS'lerini birleştirin. Boşalan yere Bulgu 5'teki yeni sorular gelsin. Not: `content_quality.py`'nin dolgu/AI-kalıp sözlükleri İngilizce odaklıdır; Türkçe metinde 0 çıkması kanıt değildir.
- **Dosyalar:** `src/lib/data/sections.ts`, `src/lib/data/faq.ts`, `src/routes/+page.svelte`

### 8. Mutlak ve doğrulanamayan iddialar
- **Önem:** Medium
- **Kanıt:** "Şifre oluşturucumuzu kullanmak **tamamen güvenlidir**"; "En İyi Şifre Oluşturma Aracı Hangisidir?" → kendi aracını kriter göstermeden öneriyor; "Neden Bir Şifre Oluşturucu Kullanmalıyım?" → "veri ihlallerine karşı korunmanızı sağlar" (güçlü şifre, sunucu tarafı ihlali engellemez; benzersizlik yalnızca etkisini sınırlar). "En Kötü 10 Şifre" listesi kaynak ve yıl belirtmiyor.
- **Öneri:** "Tamamen güvenlidir" yerine doğrulanabilir maddeler: *"Şifre tarayıcınızda crypto.getRandomValues ile üretilir, sunucuya gönderilmez ve kaydedilmez. Kod açık kaynaktır; GitHub'da inceleyebilirsiniz. Sitede yalnızca anonim ziyaret istatistikleri için Google Analytics kullanılır."* "En iyi araç" cevabını nesnel kriterlere çevirin (kriptografik rastgelelik, tarayıcıda üretim, açık kaynak, kayıt tutmama) ve aracın bunları nasıl karşıladığını yazın. "En kötü şifreler" listesine kaynak + yıl ekleyin veya "en sık kullanılan şifrelere örnekler" diye yumuşatın. İhlal cümlesini: *"…bir sitede yaşanan sızıntının diğer hesaplarınıza yayılmasını önler."*
- **Dosya:** `src/lib/data/faq.ts`

### 9. Şifre yöneticisi önerileri güncel değil / dengesiz
- **Önem:** Low
- **Kanıt:** `sections.ts` "Benzersizlik" bloğu: Passbolt, LastPass, Bitwarden — LastPass'ın 2022'de şifreli kasa yedeklerinin çalındığı olayı açıklamasız; Passbolt esasen ekip/kurum aracı.
- **Öneri:** Bireysel kullanıcı için tarafsız bir liste: Bitwarden (açık kaynak), KeePassXC (çevrimdışı, açık kaynak), Proton Pass, 1Password; tarayıcı/işletim sistemi yerleşik yöneticilerinin de seçenek olduğu. Her biri için tek cümlelik "neden" ekleyin.
- **Dosya:** `src/lib/data/sections.ts`

### 10. Tarih / güncellik sinyali yok
- **Önem:** Low
- **Kanıt:** Sayfada yayın veya güncelleme tarihi yok; `htmldate` yalnızca footer yılından 2026-01-01 türetiyor. Sunucu `last-modified: 2026-09-06`. Şemada `dateModified` yok.
- **Öneri:** Sayfa sonuna "Son güncelleme: 6 Eylül 2026" (gerçek tarih, derlemede otomatik) ve `WebPage` şemasına `dateModified`. Güvenlik tavsiyeleri yılda en az bir kez gözden geçirilmeli (NIST revizyonları).
- **Dosyalar:** `src/routes/+page.svelte`, `src/lib/data/structuredData.ts`

### 11. Görseller deneyim kanıtı sunmuyor; alt metinlerde yazım hataları
- **Önem:** Low
- **Kanıt:** 6 illüstrasyon konuyu temsil ediyor ama bilgi taşımıyor. Alt metinler: "adetini" (→ "adedini"), "surf yapıyor.." (→ "sörf yapıyor."), "…bir kadın resmi" ("resmi" gereksiz).
- **Öneri:** En az bir görseli bilgi taşıyan bir görsel yapın (ör. uzunluk–entropi grafiği veya "Ağ sekmesinde istek yok" ekran görüntüsü). Alt metinleri düzeltin, ör. `"Hedef tahtasına bakan adam: uzun şifre hesabınızı korur"`.
- **Dosya:** `src/lib/data/sections.ts`

### 12. FAQPage şeması (bilgi)
- **Önem:** Info
- **Kanıt:** `structuredData.ts` FAQPage üretiyor (16 soru).
- **Öneri:** Google FAQ zengin sonuçlarını 2026-05-07'de kaldırdı; bu şema artık SERP'te görsel bir fayda sağlamaz. Kaldırmak gerekmez (içerik ile tutarlı ve zararsız). Yeni SSS eklendiğinde aynı kaynaktan otomatik güncellenir.
- **Dosya:** `src/lib/data/structuredData.ts`
