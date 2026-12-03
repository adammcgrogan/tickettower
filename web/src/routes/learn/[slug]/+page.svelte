<script lang="ts">
	import { page } from '$app/state';
	import { APP_NAME, SITE_URL } from '$lib/brand';
	import { pages } from '$lib/pages';
	import Logo from '$lib/components/Logo.svelte';
	import Seo from '$lib/components/Seo.svelte';

	const current = $derived(pages.find((p) => p.slug === page.params.slug));
	const others = $derived(pages.filter((p) => p.slug !== page.params.slug));

	const ld = $derived(
		current
			? JSON.stringify({
					'@context': 'https://schema.org',
					'@graph': [
						{
							'@type': 'FAQPage',
							mainEntity: current.faq.map((f) => ({
								'@type': 'Question',
								name: f.q,
								acceptedAnswer: { '@type': 'Answer', text: f.a }
							}))
						},
						{
							'@type': 'SoftwareApplication',
							name: APP_NAME,
							applicationCategory: 'BusinessApplication',
							operatingSystem: 'Discord',
							url: SITE_URL,
							offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
						}
					]
				})
			: ''
	);
</script>

<svelte:head>
	{@html `<script type="application/ld+json">${ld}</` + `script>`}
</svelte:head>

{#if current}
	<Seo title="{current.title} · {APP_NAME}" description={current.description} path="/learn/{current.slug}" />
	<div class="min-h-dvh">
		<header class="border-b border-border">
			<div class="mx-auto flex h-16 max-w-3xl items-center justify-between px-5">
				<a href="/"><Logo /></a>
				<a href="/api/invite?ref=learn" data-sveltekit-reload class="btn btn-primary">Add to Discord</a>
			</div>
		</header>

		<main class="mx-auto max-w-3xl px-5 pt-14 pb-24">
			<h1 class="font-display text-4xl leading-none font-bold text-pretty sm:text-5xl">{current.h1}</h1>
			<p class="mt-5 text-lg text-pretty text-muted">{current.intro}</p>

			<div class="mt-10 space-y-10 text-[15px] leading-relaxed text-muted">
				{#each current.sections as s (s.h2)}
					<section>
						<h2 class="text-lg font-semibold text-fg">{s.h2}</h2>
						{#each s.paragraphs ?? [] as p (p)}<p class="mt-3">{p}</p>{/each}
						{#if s.bullets}
							<ul class="mt-3 list-disc space-y-1.5 pl-5">
								{#each s.bullets as b (b)}<li>{b}</li>{/each}
							</ul>
						{/if}
					</section>
				{/each}

				<section>
					<h2 class="text-lg font-semibold text-fg">Questions</h2>
					<dl class="mt-3 space-y-5">
						{#each current.faq as f (f.q)}
							<div>
								<dt class="font-medium text-fg">{f.q}</dt>
								<dd class="mt-1">{f.a}</dd>
							</div>
						{/each}
					</dl>
				</section>
			</div>

			<div class="mt-14 flex flex-wrap items-center gap-3 rounded-xl border border-border bg-surface p-6">
				<p class="min-w-0 flex-1 font-medium">Your first ticket is a few minutes away.</p>
				<a href="/api/invite?ref=learn" data-sveltekit-reload class="btn btn-primary">Add to Discord</a>
				<a href="/help/getting-started" class="btn btn-secondary">Setup guide</a>
			</div>

			{#if others.length}
				<p class="mt-10 text-sm text-subtle">
					More:
					{#each others as o, i (o.slug)}{i ? ' · ' : ''}<a class="text-muted underline underline-offset-4 hover:text-fg" href="/learn/{o.slug}">{o.title}</a>{/each}
				</p>
			{/if}
		</main>
	</div>
{/if}
