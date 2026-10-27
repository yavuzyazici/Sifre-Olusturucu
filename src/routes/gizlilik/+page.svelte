<script lang="ts">
	import InfoPage from '$lib/components/InfoPage.svelte';
	import InfoPageHead from '$lib/components/InfoPageHead.svelte';
	import {
		AUTHOR_NAME,
		AUTHOR_URL,
		GITHUB_ISSUES_URL,
		GITHUB_URL,
		SITE_URL
	} from '$lib/data/structuredData';

	const url = `${SITE_URL}/gizlilik/`;
	const title = 'Gizlilik Politikası | Şifre Oluşturucu';
	const description =
		'Şifre Oluşturucu hangi verileri işler? Şifreler tarayıcınızda üretilir ve hiçbir yere gönderilmez; tercihler, çerezler ve analitik araçları hakkında bilgiler.';
</script>

<InfoPageHead {url} {title} {description} />

<InfoPage title="Gizlilik Politikası">
	<p>
		Şifre Oluşturucu (sifreolusturucu.com) hesap, kayıt ya da form gerektirmeyen ücretsiz bir
		araçtır. Bu sayfa, siteyi kullanırken hangi verilerin işlendiğini açıklar.
	</p>

	<h2>Ürettiğiniz Şifreler</h2>
	<p>
		Şifreler yalnızca tarayıcınızda, cihazınızın kriptografik rastgele sayı üreteciyle
		(<code>crypto.getRandomValues</code>) üretilir. Üretilen şifre sunucuya ya da üçüncü taraflara
		gönderilmez ve hiçbir yerde kaydedilmez. Kaynak kodunu
		<a href={GITHUB_URL} class="weight-600 hover-effect" target="_blank" rel="noopener noreferrer"
			>GitHub’da</a
		> inceleyebilirsiniz.
	</p>

	<h2>Tarayıcınızda Saklanan Tercihler</h2>
	<p>
		Bir sonraki ziyaretinizde aynı ayarlarla devam edebilmeniz için şifre uzunluğu ve seçtiğiniz
		karakter türleri tarayıcınızın yerel depolama alanında (<code>localStorage</code>) tutulur. Bu
		bilgiler cihazınızdan çıkmaz; tarayıcınızın site verilerini temizleyerek silebilirsiniz.
		Şifrenin kendisi saklanmaz.
	</p>

	<h2>Ziyaret İstatistikleri ve Çerezler</h2>
	<ul>
		<li>
			<strong>Google Analytics:</strong> Sitenin nasıl kullanıldığını anlamak için Google Analytics
			kullanılır. Bu hizmet çerez kullanır ve görüntülenen sayfa, yaklaşık konum, cihaz ve tarayıcı
			türü, sitenin nereden ziyaret edildiği gibi bilgileri toplar. Ayrıntılar için
			<a
				href="https://policies.google.com/privacy?hl=tr"
				class="weight-600 hover-effect"
				target="_blank"
				rel="noopener noreferrer">Google Gizlilik Politikası</a
			>’na bakabilir, ölçümü
			<a
				href="https://tools.google.com/dlpage/gaoptout?hl=tr"
				class="weight-600 hover-effect"
				target="_blank"
				rel="noopener noreferrer">Google Analytics devre dışı bırakma eklentisi</a
			> ya da tarayıcınızın çerez ayarlarıyla engelleyebilirsiniz.
		</li>
		<li>
			<strong>Cloudflare:</strong> Site, güvenlik ve hız için Cloudflare üzerinden sunulur. Cloudflare
			bu amaçla IP adresi gibi bağlantı bilgilerini işler ve çerez kullanmayan Cloudflare Web
			Analytics ile toplu ziyaret istatistikleri sağlar.
		</li>
		<li>
			<strong>Sunucu kayıtları:</strong> Her web sunucusunda olduğu gibi, sitenin barındırıldığı
			sunucu teknik erişim kayıtları (IP adresi, tarih, istenen sayfa) tutabilir.
		</li>
	</ul>
	<p>Üretilen şifre bu araçların hiçbirine iletilmez. Sitede reklam bulunmaz.</p>

	<h2>Haklarınız ve İletişim</h2>
	<p>
		6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamındaki haklarınızla ilgili talepleriniz
		ve sorularınız için sitenin geliştiricisi
		<a href={AUTHOR_URL} class="weight-600 hover-effect" target="_blank" rel="noopener">{AUTHOR_NAME}</a>
		ile iletişime geçebilir ya da
		<a href={GITHUB_ISSUES_URL} class="weight-600 hover-effect" target="_blank" rel="noopener noreferrer"
			>GitHub üzerinden</a
		> bildirimde bulunabilirsiniz.
	</p>

	<h2>Değişiklikler</h2>
	<p>
		Bu politika, sitede kullanılan araçlar değiştiğinde güncellenir. Son güncelleme tarihi sayfanın
		başında yer alır.
	</p>
</InfoPage>
