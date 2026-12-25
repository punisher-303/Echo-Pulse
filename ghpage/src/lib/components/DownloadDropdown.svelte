<script>
	import { onMount } from 'svelte';
	import { downloads, primaryDownload } from '$lib/downloads.svelte.js';
	import Icon from './Icon.svelte';

	let { align = 'left', buttonClass = '', label = '', size = 'md' } = $props();

	let open = $state(false);
	let el = $state(null);

	const primary = $derived(primaryDownload());
	const options = $derived([
		{
			platform: 'Android',
			sub: 'Google Play Store',
			icon: 'stream',
			url: downloads.androidStore
		},
		{
			platform: 'Android APK',
			sub: 'Direct download · GitHub',
			icon: 'download',
			url: downloads.androidApk
		},
		{
			platform: 'Windows',
			sub: 'Microsoft Store',
			icon: 'desktop',
			url: downloads.windows
		},
		{
			platform: 'macOS',
			sub: 'DMG for macOS 15+',
			icon: 'desktop',
			url: downloads.mac
		},
		{
			platform: 'Linux',
			sub: 'Portable Linux build',
			icon: 'desktop',
			url: downloads.linux
		},
		{
			platform: 'All releases',
			sub: 'Every version on GitHub',
			icon: 'github',
			url: downloads.releases
		}
	]);

	onMount(() => {
		const outside = (e) => {
			if (el && !el.contains(e.target)) open = false;
		};
		const esc = (e) => {
			if (e.key === 'Escape') open = false;
		};
		window.addEventListener('click', outside);
		window.addEventListener('keydown', esc);
		return () => {
			window.removeEventListener('click', outside);
			window.removeEventListener('keydown', esc);
		};
	});
</script>

<div class="relative inline-block" bind:this={el}>
	<button
		type="button"
		class="btn btn-primary {size === 'lg' ? 'h-13 px-7 text-[15px]' : 'h-11 px-5 text-sm'} {buttonClass}"
		onclick={() => (open = !open)}
		aria-expanded={open}
		aria-haspopup="menu"
	>
		<Icon name="download" class="w-4 h-4" />
		<span>{label || primary.label}</span>
		<Icon name="chevronDown" class="w-3.5 h-3.5 transition-transform {open ? 'rotate-180' : ''}" />
	</button>

	{#if open}
		<div
			class="absolute z-50 mt-2.5 w-[288px] p-2 rounded-2xl glass-strong shadow-2xl origin-top card-in {align === 'right'
				? 'right-0'
				: align === 'center'
					? 'left-1/2 -translate-x-1/2'
					: 'left-0'}"
			role="menu"
		>
			{#each options as opt}
				<a
					href={opt.url}
					target="_blank"
					rel="noopener noreferrer"
					class="flex items-center justify-between gap-3 p-2.5 rounded-xl text-ink hover:bg-accent/10 border border-transparent hover:border-accent/25 transition-all group"
					role="menuitem"
					onclick={() => (open = false)}
				>
					<span class="flex items-center gap-3 min-w-0">
						<span
							class="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 bg-panel2 text-ink2 group-hover:text-accent transition-colors"
						>
							<Icon name={opt.icon} class="w-4.5 h-4.5" />
						</span>
						<span class="flex flex-col text-left min-w-0">
							<span class="text-[13px] font-semibold leading-tight">{opt.platform}</span>
							<span class="text-[11px] text-ink3 mt-0.5 truncate">{opt.sub}</span>
						</span>
					</span>
					<Icon name="arrowDown" class="w-3.5 h-3.5 text-ink3 group-hover:text-accent shrink-0 -rotate-90" />
				</a>
			{/each}
		</div>
	{/if}
</div>
