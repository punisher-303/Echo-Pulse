<script>
	import { onMount } from 'svelte';
	import { base } from '$app/paths';
	import { theme, cycleMode } from '$lib/theme.svelte.js';
	import { downloads } from '$lib/downloads.svelte.js';
	import Icon from './Icon.svelte';

	let scrolled = $state(false);
	let open = $state(false);

	const links = [
		{ href: '#experience', label: 'Experience' },
		{ href: '#features', label: 'Features' },
		{ href: '#desktop', label: 'Desktop' },
		{ href: '#gallery', label: 'Screenshots' },
		{ href: '#releases', label: 'Releases' },
		{ href: '#download', label: 'Download' }
	];

	const modeIcon = $derived(theme.mode === 'light' ? 'sun' : theme.mode === 'amoled' ? 'moon' : 'monitor');

	onMount(() => {
		const onScroll = () => (scrolled = window.scrollY > 12);
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	});
</script>

<header
	class="fixed inset-x-0 top-0 z-50 transition-all duration-300 {scrolled
		? 'bg-bg/80 backdrop-blur-xl border-b border-line shadow-[0_10px_40px_-20px_rgba(0,0,0,0.5)]'
		: 'border-b border-transparent'}"
>
	<div class="container-x h-16 flex items-center justify-between gap-4">
		<a href="#overview" class="flex items-center gap-2.5 shrink-0" aria-label="Echo Pulse home">
			<img src={`${base}/assets/icon.png`} alt="Echo Pulse icon" class="w-9 h-9 rounded-xl" width="36" height="36" />
			<span class="text-[17px] font-semibold tracking-[-0.02em]">
				Echo<span class="text-accent">Pulse</span>
			</span>
		</a>

		<nav class="hidden lg:flex items-center gap-1" aria-label="Main">
			{#each links as link}
				<a
					href={link.href}
					class="px-3.5 py-2 rounded-full text-[13px] font-medium text-ink2 hover:text-ink hover:bg-panel transition-colors"
				>
					{link.label}
				</a>
			{/each}
		</nav>

		<div class="flex items-center gap-2">
			<button
				type="button"
				class="icon-btn w-9 h-9"
				onclick={cycleMode}
				title={`Theme: ${theme.mode} — click to switch`}
				aria-label={`Theme mode: ${theme.mode}. Click to switch.`}
			>
				<Icon name={modeIcon} class="w-4 h-4" />
			</button>
			<a
				href={downloads.source}
				target="_blank"
				rel="noopener noreferrer"
				class="icon-btn w-9 h-9"
				aria-label="Echo Pulse on GitHub"
				title="GitHub repository"
			>
				<Icon name="github" class="w-4 h-4" />
			</a>
			<a href="#download" class="btn btn-primary h-9 px-4 text-[13px] hidden sm:inline-flex">
				<Icon name="download" class="w-4 h-4" />
				Download
			</a>
			<button
				type="button"
				class="icon-btn w-9 h-9 lg:hidden"
				onclick={() => (open = !open)}
				aria-label="Toggle menu"
				aria-expanded={open}
			>
				<Icon name={open ? 'close' : 'menu'} class="w-4.5 h-4.5" />
			</button>
		</div>
	</div>

	{#if open}
		<div class="lg:hidden glass-strong border-t border-line">
			<nav class="container-x py-4 flex flex-col gap-1" aria-label="Mobile">
				{#each links as link}
					<a
						href={link.href}
						class="px-3 py-2.5 rounded-xl text-sm font-medium text-ink2 hover:text-ink hover:bg-panel transition-colors"
						onclick={() => (open = false)}
					>
						{link.label}
					</a>
				{/each}
				<a href="#download" class="btn btn-primary h-11 mt-2 text-sm" onclick={() => (open = false)}>
					<Icon name="download" class="w-4 h-4" />
					Download Echo Pulse
				</a>
			</nav>
		</div>
	{/if}
</header>
