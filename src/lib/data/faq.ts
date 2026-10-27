/**
 * Sıkça sorulan sorular.
 *
 * Tek kaynak: hem sayfadaki akordiyon hem de schema.org FAQPage yapılandırılmış
 * verisi buradan üretilir. (.NET sürümünde aynı metinler iki ayrı yerde elle
 * yazılıydı ve zamanla birbirinden ayrışmıştı.)
 *
 * Tavsiyeler NIST SP 800-63B-4 ile uyumludur: uzunluk ve rastgelelik öncelikli,
 * düzenli aralıklarla zorunlu değişiklik yok. Bit değerleri bu aracın karakter
 * havuzlarından hesaplanmıştır (uzunluk × log2(havuz)).
 */

export type FaqItem = {
	question: string;
	answer: string;
};

export const faq: FaqItem[] = [
	{
		question: '8 Karakterli Şifre Nasıl Oluşturulur?',
		answer:
			'Araçtaki kaydırıcıyı 8’e getirip dört karakter türünü de seçmeniz yeterli; şifre tarayıcınızda rastgele üretilir. Ancak 8 karakter, dört türle bile yaklaşık 51 bit entropi taşır ve bugün yalnızca iki adımlı doğrulamayla birlikte kabul edilebilir bir alt sınırdır. Site izin veriyorsa 15 karakter veya daha uzun bir şifre seçin.'
	},
	{
		question: '6 Karakterli Şifre Nasıl Oluşturulur?',
		answer:
			'Kaydırıcıyı 6’ya getirmeniz yeterli; ancak 6 karakterli bir şifre büyük/küçük harf ve rakamlarla bile yalnızca yaklaşık 35 bit entropi taşır ve kısa sürede kırılabilir. Yalnızca sistem kısa bir şifre zorunlu tutuyorsa kullanın ve mümkünse iki adımlı doğrulamayı açın.'
	},
	{
		question: 'En İyi Şifre Nasıl Oluşturulur?',
		answer:
			'En iyi şifre; uzun (en az 15 karakter), rastgele üretilmiş ve yalnızca tek bir hesapta kullanılan şifredir. Kendi seçtiğiniz kelimeler, isimler ve tarihler tahmin edilebilir kalıplar oluşturur. Bu yüzden şifreyi bir şifre oluşturucuya ürettirip bir şifre yöneticisinde saklamak en güvenli yoldur.'
	},
	{
		question: 'Dünyanın En Zor Şifresi Nedir?',
		answer:
			'Tek bir "en zor şifre" yoktur; internette yayımlanan her şifre saldırı sözlüklerine girer. Şifrenin gücü uzunluğa ve karakterlerin gerçekten rastgele seçilmesine bağlıdır: dört karakter türüyle üretilmiş 16 karakterlik rastgele bir şifre yaklaşık 104 bit, 24 karakterlik bir şifre ise yaklaşık 156 bit entropi taşır.'
	},
	{
		question: 'Şifre Nasıl Hazırlanır?',
		answer:
			'Şifre hazırlarken isim, doğum tarihi, takım adı gibi kişisel bilgileri ve "qwerty", "123456" gibi klavye dizilerini kullanmayın. En az 15 karakterlik rastgele bir şifre üretin, her hesap için ayrı bir şifre kullanın ve şifrelerinizi bir şifre yöneticisinde saklayın.'
	},
	{
		question: 'Güvenli Bir Şifre Nasıl Oluşturulur?',
		answer:
			'Güvenli bir şifre için en az 15, tercihen 16 veya daha fazla karakterlik, rastgele üretilmiş bir şifre kullanın ve her hesap için farklı bir şifre seçin. Şifrenizi belirli aralıklarla değiştirmeniz gerekmez; yalnızca sızdırıldığından şüphelendiğinizde hemen değiştirin. Mümkün olan her hesapta iki adımlı doğrulamayı da açın.'
	},
	{
		question: 'Şifremi Ne Sıklıkla Değiştirmeliyim?',
		answer:
			'Belirli aralıklarla değiştirmeniz gerekmez. NIST SP 800-63B-4 rehberine göre servisler şifrenin düzenli olarak değiştirilmesini zorunlu tutmamalı, yalnızca ele geçirildiğine dair bir işaret olduğunda değişiklik istemelidir. Zorunlu değişiklikler kullanıcıları "Sifre1", "Sifre2" gibi tahmin edilebilir varyasyonlara iter. Bir sızıntıdan haberdar olduğunuzda ya da şüphelendiğinizde ise şifrenizi hemen değiştirin.'
	},
	{
		question: 'Şifre Oluşturucumuzu Kullanmak Güvenli mi?',
		answer:
			'Şifre tarayıcınızda, kriptografik rastgele sayı üreteciyle (crypto.getRandomValues) üretilir; sunucuya gönderilmez ve kaydedilmez. Kaynak kodu GitHub’da herkese açıktır. Sitede yalnızca ziyaret istatistikleri için Google Analytics ve Cloudflare Web Analytics kullanılır; üretilen şifre bu araçlara iletilmez.'
	},
	{
		question: 'Neden Bir Şifre Oluşturucu Kullanmalıyım?',
		answer:
			'İnsanların seçtiği şifreler isim, tarih ve kelime gibi tahmin edilebilir kalıplara kayar. Şifre oluşturucu her karakteri eşit olasılıkla seçer; böylece tahmin edilmesi zor şifreler saniyeler içinde hazır olur ve her hesap için ayrı şifre kullanmak kolaylaşır. Bu da bir sitede yaşanan sızıntının diğer hesaplarınıza yayılmasını önler.'
	},
	{
		question: 'Her Hesabım İçin Özgün Birer Şifre Kullanmam Gerekiyor mu?',
		answer:
			'Evet. Aynı şifreyi birden fazla yerde kullanırsanız, bir sitede sızan şifreniz saldırganlar tarafından otomatik olarak diğer sitelerde de denenir. Her hesaba ayrı şifre vermek, bir sızıntının etkisini yalnızca o hesapla sınırlar.'
	},
	{
		question: 'En Kötü 10 Şifre Hangileridir?',
		answer:
			'Sızıntı listelerinde sıkça görülen zayıf şifrelere örnekler: "123456", "password", "12345678", "qwerty", "abc123", "111111", "letmein", "monkey", "1234", "passw0rd". Bu tür şifreler saldırganların ilk denediği tahminler arasındadır ve saniyeler içinde kırılır.'
	},
	{
		question: 'En İyi Şifre Oluşturma Aracı Hangisidir?',
		answer:
			'İyi bir şifre oluşturma aracı kriptografik rastgele sayı üreteci kullanır, şifreyi tarayıcınızda üretip sunucuya göndermez, kayıt tutmaz ve kaynak kodunu incelemeye açar. Şifre Oluşturucu bu ölçütlerin hepsini karşılar; şifre yöneticilerinin yerleşik üreteçleri de iyi bir seçenektir.'
	},
	{
		question: 'Güçlü Bir Şifre İçin Gereklilikler Nelerdir?',
		answer:
			'Güçlü bir şifre en az 15 karakter uzunluğunda, rastgele üretilmiş ve yalnızca bir hesapta kullanılan şifredir. Büyük-küçük harf, rakam ve sembol kullanmak her karakterin alabileceği değer sayısını artırır; ama en belirleyici etken uzunluktur. Sızıntı listelerinde yer alan ya da kişisel bilgi içeren şifreler, karmaşık görünseler bile zayıftır.'
	},
	{
		question: 'Site Sembol Kabul Etmiyorsa Ne Yapmalıyım?',
		answer:
			'Sembol kutucuğunun işaretini kaldırın ve kaybedilen gücü uzunlukla telafi edin. Harf ve rakamlardan oluşan 18 karakterlik bir şifre yaklaşık 107 bit entropi taşır; bu, sembollü 16 karakterlik bir şifreden (yaklaşık 104 bit) daha güçlüdür.'
	},
	{
		question: 'Nasıl Rastgele Oluşturulmuş Bir Şifre Elde Edebilirim?',
		answer:
			'Sayfanın en üstündeki araç, sayfa açılır açılmaz rastgele bir şifre üretir. Uzunluğu kaydırıcıyla, karakter türlerini kutucuklarla seçin; yeni bir şifre için yenile düğmesine, kopyalamak için "Kopyala" düğmesine basın.'
	},
	{
		question: 'Şifre Oluşturucular Ele Geçirilebilir mi?',
		answer:
			'Şifreyi sunucuda üreten ya da kaydeden bir araç ele geçirilirse üretilen şifreler de tehlikeye girebilir. Bu yüzden şifreyi tarayıcıda üreten, kayıt tutmayan ve kaynak kodu açık araçları tercih edin. Tarayıcınızın geliştirici araçlarındaki Ağ (Network) sekmesinden şifrenin hiçbir isteğe eklenmediğini kendiniz de kontrol edebilirsiniz.'
	},
	{
		question: 'Şifreleri Depolamanın Güvenli Bir Yolu Var mı?',
		answer:
			'Evet, şifre yöneticileri şifrelerinizi güvenli bir şekilde saklamak için en iyi yoldur. Bu araçlar tüm şifrelerinizi şifrelenmiş biçimde saklar ve yalnızca ana parolanızla açılır. Ana parolanızı uzun ve benzersiz seçin, şifre yöneticinizde de iki adımlı doğrulamayı açın.'
	},
	{
		question: 'Şifremin Sızdırılıp Sızdırılmadığını Nasıl Anlarım?',
		answer:
			'Have I Been Pwned (haveibeenpwned.com) gibi servislerle e-posta adresinizin bilinen veri sızıntılarında yer alıp almadığını kontrol edebilirsiniz. Birçok şifre yöneticisi ve tarayıcı da kayıtlı şifrelerinizi sızıntı listeleriyle karşılaştırır. Sızan bir şifreyi hemen değiştirin ve aynı şifreyi kullandığınız diğer hesapları da güncelleyin.'
	},
	{
		question: 'Yapay Zekâya Şifre Ürettirmek Güvenli mi?',
		answer:
			'Önerilmez. Dil modelleri kriptografik rastgele sayı üreteci değildir; ürettikleri şifreler belirli kalıplara kayabilir ve sohbet geçmişinde saklanabilir. Şifreyi tarayıcınızda kriptografik olarak üreten bir araç kullanın.'
	}
];
