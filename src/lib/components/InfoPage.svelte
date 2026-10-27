<script lang="ts">
	import type { Snippet } from 'svelte';
	import { CONTENT_UPDATED } from '$lib/data/structuredData';

	let { title, children }: { title: string; children: Snippet } = $props();

	const updatedLabel = new Date(`${CONTENT_UPDATED}T00:00:00`).toLocaleDateString('tr-TR', {
		day: 'numeric',
		month: 'long',
		year: 'numeric'
	});
</script>

<!-- Hakkında / Gizlilik gibi düz metin sayfalarının ortak iskeleti. -->
<main class="info-page mx-auto w-full max-w-[48rem] px-4 py-16">
	<h1 class="text-primary mb-4 text-4xl font-bold max-[540px]:text-3xl">{title}</h1>
	<p class="text-text-muted mb-10 text-sm">
		Son güncelleme: <time datetime={CONTENT_UPDATED}>{updatedLabel}</time>
	</p>

	{@render children()}

	<p class="mt-12">
		<a href="/" class="weight-600 hover-effect">← Şifre Oluşturucuya dön</a>
	</p>
</main>

<style>
	.info-page :global(h2) {
		margin: 2.5rem 0 1rem;
		font-size: 1.5rem;
		font-weight: 600;
		color: var(--text-dark);
	}

	.info-page :global(p),
	.info-page :global(li) {
		color: var(--text-muted);
		line-height: 1.75;
	}

	.info-page :global(p + p) {
		margin-top: 1rem;
	}

	.info-page :global(ul) {
		margin: 1rem 0;
		padding-left: 1.25rem;
		list-style: disc;
	}

	.info-page :global(li + li) {
		margin-top: 0.5rem;
	}

	.info-page :global(code) {
		font-size: 0.9em;
	}
</style>
