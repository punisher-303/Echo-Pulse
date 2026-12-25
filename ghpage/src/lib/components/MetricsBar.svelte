<script>
	import { downloads } from '$lib/downloads.svelte.js';
	import { formatCount } from '$lib/utils/github.js';
	import Icon from './Icon.svelte';

	const stats = $derived([
		{
			icon: 'sparkles',
			label: 'Latest release',
			value: downloads.version,
			sub: 'Active development'
		},
		{
			icon: 'download',
			label: 'GitHub downloads',
			value: downloads.totalDownloads ? formatCount(downloads.totalDownloads) : downloads.ready ? 'Live' : '···',
			sub: 'All releases'
		},
		{
			icon: 'star',
			label: 'GitHub stars',
			value: downloads.stars != null ? formatCount(downloads.stars) : downloads.ready ? '—' : '···',
			sub: 'Open-source community'
		},
		{
			icon: 'shield',
			label: 'License',
			value: 'GPL-3.0',
			sub: 'Free forever'
		}
	]);
</script>

<section class="relative pb-10 md:pb-16">
	<div class="container-x">
		<div class="glass rounded-[28px] p-3 sm:p-4 grid grid-cols-2 lg:grid-cols-4 gap-3 reveal">
			{#each stats as stat}
				<div class="rounded-2xl p-4 sm:p-5 flex items-center gap-3.5 bg-panel2/40 border border-line">
					<span
						class="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 text-accent"
						style="background: color-mix(in srgb, var(--c-accent) 14%, transparent);"
					>
						<Icon name={stat.icon} class="w-5 h-5" />
					</span>
					<div class="min-w-0">
						<div class="font-mono text-[10px] uppercase tracking-[0.14em] text-ink3 leading-none mb-1.5">
							{stat.label}
						</div>
						<div class="text-[22px] sm:text-[25px] font-semibold leading-none tracking-[-0.02em] truncate">
							{stat.value}
						</div>
						<div class="text-[11px] text-ink3 mt-1.5 truncate">{stat.sub}</div>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>
