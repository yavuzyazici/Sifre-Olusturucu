<script lang="ts">
	import {
		OG_IMAGE,
		OG_IMAGE_ALT,
		SITE_NAME,
		subPageStructuredData
	} from '$lib/data/structuredData';

	let {
		url,
		title,
		description,
		type = 'WebPage'
	}: {
		url: string;
		title: string;
		description: string;
		type?: 'WebPage' | 'AboutPage';
	} = $props();
</script>

<!-- Alt sayfaların <head> etiketleri: başlık, açıklama, kanonik adres, OG ve şema. -->
<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta name="robots" content="index, follow" />
	<link rel="canonical" href={url} />

	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content={OG_IMAGE} />
	<meta property="og:image:alt" content={OG_IMAGE_ALT} />
	<meta property="og:url" content={url} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:locale" content="tr_TR" />
	<meta name="twitter:card" content="summary_large_image" />

	{@html subPageStructuredData({ url, title, description, type })}
</svelte:head>
