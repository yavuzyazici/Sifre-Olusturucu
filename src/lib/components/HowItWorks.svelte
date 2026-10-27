<script lang="ts">
	import { GITHUB_URL } from '$lib/data/structuredData';

	const PASSWORD_SOURCE_URL = `${GITHUB_URL}/blob/main/src/lib/password.ts`;
</script>

<!--
	"Şifre Oluşturucu Nasıl Çalışır?" bölümü. Kodda olan güvenlik özelliklerini
	(tarayıcıda üretim, crypto.getRandomValues, modülo sapmasının önlenmesi)
	ziyaretçiye ve arama motorlarına okunabilir metin olarak anlatır.
-->
<div class="grid grid-cols-2 gap-6 px-[100px] max-[1024px]:px-[40px] max-[768px]:grid-cols-1 max-[630px]:px-[20px]">
	<div class="border-bg-primary rounded-md border p-8 max-[540px]:p-6">
		<h3 class="text-text-primary mb-3 text-xl font-semibold">Şifreniz Yalnızca Tarayıcınızda Üretilir</h3>
		<p class="text-text-muted">
			Şifre, sayfayı açtığınız cihazda üretilir; sunucuya gönderilmez ve hiçbir yerde kaydedilmez.
			Tarayıcınızda yalnızca uzunluk ve karakter türü tercihleriniz (localStorage) saklanır, şifrenin
			kendisi saklanmaz.
		</p>
	</div>

	<div class="border-bg-primary rounded-md border p-8 max-[540px]:p-6">
		<h3 class="text-text-primary mb-3 text-xl font-semibold">Kriptografik Rastgelelik</h3>
		<p class="text-text-muted">
			Araç, tahmin edilebilir <code>Math.random</code> yerine tarayıcının kriptografik rastgele sayı
			üretecini (<code>crypto.getRandomValues</code>) kullanır. Bu üreteç, işletim sisteminin güvenlik
			amaçlı rastgelelik kaynağından beslenir.
		</p>
	</div>

	<div class="border-bg-primary rounded-md border p-8 max-[540px]:p-6">
		<h3 class="text-text-primary mb-3 text-xl font-semibold">Her Karakter Eşit Olasılıkla Seçilir</h3>
		<p class="text-text-muted">
			Rastgele sayıyı karakter havuzunun boyutuna indirgerken oluşabilecek küçük sapma (modülo
			sapması), aralık dışında kalan değerler atılarak önlenir. Böylece havuzdaki her karakterin
			seçilme olasılığı eşittir.
		</p>
	</div>

	<div class="border-bg-primary rounded-md border p-8 max-[540px]:p-6">
		<h3 class="text-text-primary mb-3 text-xl font-semibold">Kendiniz Doğrulayın</h3>
		<p class="text-text-muted">
			Kaynak kodu açıktır; şifreyi üreten kodu
			<a
				href={PASSWORD_SOURCE_URL}
				class="weight-600 hover-effect italic"
				target="_blank"
				rel="noopener noreferrer">GitHub’da</a
			>
			inceleyebilirsiniz. Tarayıcınızın geliştirici araçlarındaki Ağ (Network) sekmesinden şifrenin
			hiçbir isteğe eklenmediğini de kontrol edebilirsiniz.
		</p>
	</div>
</div>
