<script lang="ts">
	import InfoPage from '$lib/components/InfoPage.svelte';
	import InfoPageHead from '$lib/components/InfoPageHead.svelte';
	import { NIST_URL } from '$lib/data/sections';
	import {
		AUTHOR_NAME,
		AUTHOR_URL,
		GITHUB_ISSUES_URL,
		GITHUB_URL,
		SITE_URL
	} from '$lib/data/structuredData';

	const url = `${SITE_URL}/hakkinda/`;
	const title = 'Hakkında | Şifre Oluşturucu';
	const description =
		'Şifre Oluşturucu nedir, kim geliştirdi ve şifreleri nasıl üretir? Açık kaynaklı, tarayıcıda çalışan ücretsiz şifre oluşturucu hakkında bilgiler.';
</script>

<InfoPageHead {url} {title} {description} type="AboutPage" />

<InfoPage title="Hakkında">
	<p>
		Şifre Oluşturucu; güçlü ve rastgele şifreleri ücretsiz, kayıt gerektirmeden ve tamamen
		tarayıcınızda üretmek için geliştirilmiş, açık kaynaklı bir araçtır.
	</p>

	<h2>Neden Bu Araç?</h2>
	<p>
		Şifre üreten bir araca güvenebilmek için şifrenin nerede ve nasıl üretildiğini bilmek gerekir.
		Bu yüzden Şifre Oluşturucu’da şifre sizin cihazınızda üretilir, hiçbir yere gönderilmez ve
		uygulamanın tüm kodu herkesin incelemesine açıktır.
	</p>

	<h2>Şifreler Nasıl Üretilir?</h2>
	<p>
		Araç, tarayıcının kriptografik rastgele sayı üretecini (<code>crypto.getRandomValues</code>)
		kullanır ve seçtiğiniz karakter havuzundaki her karakteri eşit olasılıkla seçer. Şifre gücü,
		şifrenin entropisine (bit) göre gösterilir. Ayrıntılar için ana sayfadaki
		<a href="/#nasil-calisir" class="weight-600 hover-effect">Nasıl Çalışır?</a> bölümüne
		bakabilirsiniz.
	</p>

	<h2>Tavsiyelerin Kaynağı</h2>
	<p>
		Sitedeki şifre tavsiyeleri ABD Ulusal Standartlar ve Teknoloji Enstitüsü’nün dijital kimlik
		rehberi
		<a href={NIST_URL} class="weight-600 hover-effect" target="_blank" rel="noopener noreferrer"
			>NIST SP 800-63B-4</a
		> esas alınarak hazırlanır ve rehber güncellendikçe gözden geçirilir.
	</p>

	<h2>Geliştirici</h2>
	<p>
		Şifre Oluşturucu,
		<a href={AUTHOR_URL} class="weight-600 hover-effect" target="_blank" rel="noopener">{AUTHOR_NAME}</a>
		tarafından geliştirilmektedir. Kaynak kodu
		<a href={GITHUB_URL} class="weight-600 hover-effect" target="_blank" rel="noopener noreferrer"
			>GitHub’da</a
		> açıktır.
	</p>

	<h2>İletişim ve Geri Bildirim</h2>
	<p>
		Hata bildirimleri, öneriler ve sorular için
		<a href={GITHUB_ISSUES_URL} class="weight-600 hover-effect" target="_blank" rel="noopener noreferrer"
			>GitHub üzerinden</a
		> kayıt açabilirsiniz. Sitede işlenen veriler hakkında bilgi için
		<a href="/gizlilik/" class="weight-600 hover-effect">Gizlilik Politikası</a>’na bakın.
	</p>
</InfoPage>
