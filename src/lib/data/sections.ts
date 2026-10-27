/** "Neden Güçlü Bir Şifre Kullanmalısınız?" bölümündeki içerik blokları. */

export type ContentBlock = {
	title: string;
	/** Statik, proje içinde yazılmış metin. Bağlantı içerebildiği için {@html} ile basılır. */
	paragraphsHtml: string[];
	image: {
		src: string;
		/** Görselin gerçek piksel boyutları: tarayıcı yerini doğru en-boy oranıyla ayırır (CLS). */
		width: number;
		height: number;
		alt: string;
		title?: string;
	};
	/** true ise görsel solda, metin sağda görünür. */
	imageFirst: boolean;
};

const externalLink = (href: string, text: string) =>
	`<a class="weight-600 italic hover-effect" href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`;

export const NIST_URL = 'https://pages.nist.gov/800-63-4/sp800-63b.html';

export const contentBlocks: ContentBlock[] = [
	{
		title: 'Uzunluk: En Az 15 Karakter Hedefleyin',
		paragraphsHtml: [
			`Şifrenizin uzunluğu, gücünü belirleyen en önemli etkendir. Her ek karakter, deneme yanılma saldırısının taraması gereken olasılık sayısını katlayarak büyütür. Güncel ${externalLink(NIST_URL, 'NIST SP 800-63B-4')} rehberi, tek başına kullanılan şifreler için en az 15 karakter önerir; bu aracın varsayılan uzunluğu bu yüzden 18 karakterdir. E-posta ve şifre yöneticisi gibi kritik hesaplarda 20 karakter veya daha uzun şifreler kullanabilirsiniz.`
		],
		image: {
			src: '/resimler/sifreni-uzun-tut.webp',
			width: 523,
			height: 326,
			alt: 'Hedef tahtasının önünde duran adam: uzun şifre hesabınızı korur'
		},
		imageFirst: false
	},
	{
		title: 'Karmaşıklık: Harflerden Sayılara Her Şeyi Kullanın',
		paragraphsHtml: [
			'Büyük ve küçük harf, rakam ve sembol kullanmak, her karakterin alabileceği değer sayısını artırır: dört türün tamamı seçildiğinde bu araçtaki karakter havuzu 90 karakterdir. Ancak karmaşıklık yalnızca rastgele olduğunda işe yarar. "P@ssw0rd123!" gibi harf yerine sembol koyma hileleri saldırganların ilk denediği kalıplardır ve sızıntı listelerinde sıkça yer alır; gerçek güç uzunluk ve rastgelelikten gelir.'
		],
		image: {
			src: '/resimler/karmasik-sifre-olustur.webp',
			width: 523,
			height: 296,
			alt: 'Elinde karakter sözlüğü tutan kadın: farklı karakter türleri'
		},
		imageFirst: true
	},
	{
		title: 'Benzersizlik: Her Hesap İçin Farklı Şifre Kullanın',
		paragraphsHtml: [
			'Her hesap için ayrı şifre kullanmak, bir sitede yaşanan sızıntının diğer hesaplarınıza yayılmasını önler. Saldırganlar sızan e-posta ve şifre çiftlerini başka sitelerde otomatik olarak dener; aynı şifreyi birden fazla yerde kullanıyorsanız tek bir sızıntı tüm hesaplarınızı tehlikeye atar.',
			`Onlarca farklı şifreyi akılda tutmak mümkün değil; bu yüzden bir şifre yöneticisi kullanın. Örn: ${externalLink('https://bitwarden.com/', 'Bitwarden')} (açık kaynak), ${externalLink('https://keepassxc.org/', 'KeePassXC')} (çevrimdışı, açık kaynak), ${externalLink('https://proton.me/pass', 'Proton Pass')} ya da tarayıcınızın ve işletim sisteminizin yerleşik şifre yöneticisi.`
		],
		image: {
			src: '/resimler/her-hesaba-yeni-sifre-olustur.webp',
			width: 523,
			height: 311,
			alt: 'Her hesap için ayrı şifreyi simgeleyen sayılara bakan kullanıcı',
			title: 'Güvenlik İçin Her Hesaba Farklı Şifre Oluştur'
		},
		imageFirst: false
	},
	{
		title: 'Hatırlanabilir Şifre: Parola Öbeği (Passphrase)',
		paragraphsHtml: [
			'Ezberlemeniz gereken birkaç şifre için (örneğin şifre yöneticisinin ana parolası veya bilgisayar girişi) rastgele seçilmiş 5–6 kelimeden oluşan bir parola öbeği kullanabilirsiniz. Önemli olan, kelimeleri sizin değil rastgele bir yöntemin seçmesidir: bilinen deyimler ve "Kelime + rakam + !" kalıbı tahmin edilmeye açıktır. Kelimeler birbiriyle ilgisiz ve rastgele seçildiğinde öbek hem hatırlanabilir hem de güçlü olur.'
		],
		image: {
			src: '/resimler/anlasilabilir-sifre-olustur.webp',
			width: 523,
			height: 368,
			alt: 'Elindeki büyüteçle soru işaretlerini inceleyen genç',
			title: 'Hatırlanabilir ve Güçlü Bir Parola Öbeği Oluştur'
		},
		imageFirst: true
	},
	{
		title: 'Rastgelelik: Şifreyi Siz Değil, Üreteç Seçsin',
		paragraphsHtml: [
			'İnsanlar rastgele seçtiklerini düşündüklerinde bile isimlere, tarihlere, klavye dizilerine ve kelime sonuna eklenen rakamlara yönelir. Saldırı araçları bu alışkanlıkları bildiği için önce onları dener. Bir şifre oluşturucu ise her karakteri eşit olasılıkla seçer; bu araç da bunun için tarayıcınızın kriptografik rastgele sayı üretecini kullanır.'
		],
		image: {
			src: '/resimler/sifre-olustururken-karmasikliga-dikkat-et.webp',
			width: 523,
			height: 315,
			alt: 'Karmaşık şifreyi temsil eden nesneleri inceleyen kadın',
			title: 'Şifreyi Rastgele Bir Üretece Seçtirin'
		},
		imageFirst: false
	},
	{
		title: 'Güvenli Gezinme: İnternette Güvende Kalın',
		paragraphsHtml: [
			'Güçlü şifreler, çevrimiçi hesaplarınızı korumanın yalnızca bir adımıdır. Mümkün olan her hesapta iki adımlı doğrulamayı (2FA) açın; destekleyen sitelerde şifre yerine geçiş anahtarı (passkey) kullanın. Cihazlarınızı ve tarayıcınızı güncel tutmak ve şifrenizi yalnızca adres çubuğundan doğruladığınız sitelere girmek de oltalama saldırılarına karşı korur.'
		],
		image: {
			src: '/resimler/sifre-olusturucu-ile-guvenli-gezin.webp',
			width: 523,
			height: 302,
			alt: 'İnternette güvenle gezinen adam',
			title: 'Şifre Oluşturucu Sayesinde Güvenli Şifrelere Sahip Ol'
		},
		imageFirst: true
	}
];
