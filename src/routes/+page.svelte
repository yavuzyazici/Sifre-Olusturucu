<script lang="ts">
	import ContentBlock from '$lib/components/ContentBlock.svelte';
	import EntropyTable from '$lib/components/EntropyTable.svelte';
	import FaqAccordion from '$lib/components/FaqAccordion.svelte';
	import HowItWorks from '$lib/components/HowItWorks.svelte';
	import PasswordGenerator from '$lib/components/PasswordGenerator.svelte';
	import StrengthPillars from '$lib/components/StrengthPillars.svelte';
	import { faq } from '$lib/data/faq';
	import { NIST_URL, contentBlocks } from '$lib/data/sections';
	import {
		AUTHOR_NAME,
		AUTHOR_URL,
		CONTENT_UPDATED,
		OG_IMAGE,
		OG_IMAGE_ALT,
		OG_IMAGE_HEIGHT,
		OG_IMAGE_WIDTH,
		PAGE_DESCRIPTION,
		PAGE_TITLE,
		PAGE_URL,
		SITE_NAME,
		structuredDataTags
	} from '$lib/data/structuredData';

	const updatedLabel = new Date(`${CONTENT_UPDATED}T00:00:00`).toLocaleDateString('tr-TR', {
		day: 'numeric',
		month: 'long',
		year: 'numeric'
	});
</script>

<svelte:head>
	<title>{PAGE_TITLE}</title>
	<meta name="description" content={PAGE_DESCRIPTION} />
	<meta
		name="keywords"
		content="şifre oluşturucu, sifre oluşturucu, sifre olusturucu, sifre olustur, güçlü şifre oluşturucu, güvenli şifre oluşturucu, parola oluşturucu"
	/>
	<meta name="robots" content="index, follow" />
	<link rel="canonical" href={PAGE_URL} />

	<!-- Open Graph -->
	<meta property="og:title" content={PAGE_TITLE} />
	<meta property="og:description" content={PAGE_DESCRIPTION} />
	<meta property="og:image" content={OG_IMAGE} />
	<meta property="og:image:width" content={String(OG_IMAGE_WIDTH)} />
	<meta property="og:image:height" content={String(OG_IMAGE_HEIGHT)} />
	<meta property="og:image:alt" content={OG_IMAGE_ALT} />
	<meta property="og:url" content={PAGE_URL} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:locale" content="tr_TR" />

	<!-- Twitter -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={PAGE_TITLE} />
	<meta name="twitter:description" content={PAGE_DESCRIPTION} />
	<meta name="twitter:image" content={OG_IMAGE} />
	<meta name="twitter:image:alt" content={OG_IMAGE_ALT} />

	{@html structuredDataTags()}
</svelte:head>

<div class="flex flex-col items-center justify-center gap-24">
	<main class="w-full">
		<PasswordGenerator />
	</main>

	<section id="nasil-calisir" class="w-full">
		<h2 class="text-text-dark mb-8 text-center text-4xl font-medium max-[540px]:text-3xl">
			Şifre Oluşturucu Nasıl Çalışır?
		</h2>
		<p class="text-text-muted mx-auto mb-16 max-w-[48rem] px-4 text-center text-lg max-[540px]:text-base">
			Şifreler sunucuda değil, tarayıcınızda kriptografik olarak üretilir. Üretilen şifre hiçbir
			yere gönderilmez ve kaydedilmez.
		</p>

		<HowItWorks />
	</section>

	<section class="w-full">
		<h2 class="text-text-dark mb-8 text-center text-4xl font-medium max-[540px]:text-3xl">
			Bir Parolayı Güçlü Yapan Nedir?
		</h2>
		<p class="text-text-muted mx-auto mb-16 max-w-[48rem] px-4 text-center text-lg max-[540px]:text-base">
			Güçlü bir parola uzun (en az 15 karakter), rastgele üretilmiş ve her hesap için benzersizdir.
			Büyük-küçük harf, rakam ve sembol kullanmak gücü artırır; ama en belirleyici etken uzunluktur.
		</p>

		<StrengthPillars />
	</section>

	<section id="sifre-kac-karakter-olmali" class="w-full">
		<h2 class="text-text-dark mb-8 text-center text-4xl font-medium max-[540px]:text-3xl">
			Şifre Kaç Karakter Olmalı?
		</h2>
		<p class="text-text-muted mx-auto mb-16 max-w-[48rem] px-4 text-center text-lg max-[540px]:text-base">
			Tek başına kullanılan şifrelerde en az 15 karakter; şifre yöneticisinin ana parolası gibi
			kritik şifrelerde 20 karakter veya daha fazlası önerilir. Karakter türlerinin katkısı da
			önemlidir: yalnızca rakamlardan oluşan 12 karakterlik bir şifre, dört türle üretilmiş 8
			karakterlik bir şifreden bile zayıftır.
		</p>

		<EntropyTable />
	</section>

	<section class="mt-16 w-full">
		<h2 class="text-text-dark mb-8 text-center text-4xl font-medium max-[540px]:text-3xl">
			Neden Güçlü Bir Şifre Kullanmalısınız?
		</h2>
		<p class="text-text-muted mx-auto mb-16 max-w-[48rem] px-4 text-center text-lg max-[540px]:text-base">
			Zayıf ya da birden fazla yerde kullanılan şifreler, hesap ele geçirmelerinin en yaygın
			nedenleri arasındadır. Aşağıdaki ilkeler, şifrenizi tahmin ve deneme yanılma saldırılarına
			karşı dayanıklı kılar.
		</p>

		<div
			class="flex flex-col items-center justify-center gap-20 px-[100px] max-[630px]:px-[20px]"
		>
			{#each contentBlocks as block (block.title)}
				<ContentBlock {block} />
			{/each}
		</div>
	</section>

	<section class="mb-16 w-full">
		<h2 class="text-text-dark mb-8 text-center text-4xl font-medium max-[540px]:text-3xl">
			Şifre Oluşturucu Sıkça Sorulan Sorular
		</h2>

		<FaqAccordion items={faq} />

		<p class="text-text-muted mt-12 px-[100px] text-center text-sm max-[630px]:px-[20px]">
			Son güncelleme: <time datetime={CONTENT_UPDATED}>{updatedLabel}</time> · Hazırlayan:
			<a href={AUTHOR_URL} class="weight-600 hover-effect" target="_blank" rel="noopener">{AUTHOR_NAME}</a>
			· Kaynak:
			<a href={NIST_URL} class="weight-600 hover-effect" target="_blank" rel="noopener noreferrer"
				>NIST SP 800-63B-4</a
			>
		</p>
	</section>
</div>
