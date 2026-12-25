<script>
	import { onMount, onDestroy } from 'svelte';
	import { base } from '$app/paths';
	import { downloads } from '$lib/downloads.svelte.js';
	import Icon from './Icon.svelte';
	import DownloadDropdown from './DownloadDropdown.svelte';

	const shots = [
		{ id: '04', label: 'Now Playing' },
		{ id: '07', label: 'Lyrics' },
		{ id: '15', label: 'Listen Together' },
		{ id: '11', label: 'Wrapped' },
		{ id: '03', label: 'Canvas' },
		{ id: '08', label: 'Equalizer' }
	];

	let active = $state(0);
	let timer = null;

	onMount(() => {
		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (!reduce) {
			timer = setInterval(() => {
				active = (active + 1) % shots.length;
			}, 3400);
		}
		return () => {
			if (timer) clearInterval(timer);
		};
	});

	onDestroy(() => {
		if (timer) clearInterval(timer);
	});

	function pick(i) {
		active = i;
	}
</script>

<section id="overview" class="relative pt-28 md:pt-36 pb-10 md:pb-16 scroll-mt-20">
	<div class="container-x grid lg:grid-cols-[1.02fr_0.98fr] gap-12 lg:gap-8 items-center">
		<!-- Copy -->
		<div class="relative z-10 text-center lg:text-left">
			<div
				class="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass text-[11px] font-mono uppercase tracking-[0.14em] text-ink2 mb-6"
			>
				<span class="relative flex h-2 w-2">
					<span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-70"></span>
					<span class="relative inline-flex h-2 w-2 rounded-full bg-accent"></span>
				</span>
				Free &amp; open source · Android + Desktop
			</div>

			<h1 class="text-[clamp(2.6rem,6.4vw,4.7rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
				Every song.<br />
				<span class="text-gradient">Zero ads.</span>
			</h1>

			<p class="mt-6 text-[15px] leading-[1.8] text-ink2 max-w-[520px] mx-auto lg:mx-0">
				<strong class="font-medium text-ink">Echo Pulse</strong> is a free, open-source music player for Android and
				Desktop. Stream from YouTube Music and YouTube without ads, with word-by-word lyrics, Spotify Canvas, a
				ten-band equalizer and a player that looks the way you want.
			</p>

			<div class="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3">
				<DownloadDropdown label="" />
				<a
					href={downloads.source}
					target="_blank"
					rel="noopener noreferrer"
					class="btn btn-ghost h-11 px-5 text-sm"
				>
					<Icon name="github" class="w-4.5 h-4.5" />
					View source
				</a>
			</div>

			<div class="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-[12px] text-ink3">
				<span class="inline-flex items-center gap-1.5"><Icon name="check" class="w-3.5 h-3.5 text-accent" /> Android 8+</span>
				<span class="inline-flex items-center gap-1.5"><Icon name="check" class="w-3.5 h-3.5 text-accent" /> Windows</span>
				<span class="inline-flex items-center gap-1.5"><Icon name="check" class="w-3.5 h-3.5 text-accent" /> macOS 15+</span>
				<span class="inline-flex items-center gap-1.5"><Icon name="check" class="w-3.5 h-3.5 text-accent" /> Linux</span>
				<span class="inline-flex items-center gap-1.5"><Icon name="check" class="w-3.5 h-3.5 text-accent" /> GPL-3.0</span>
			</div>
		</div>

		<!-- Phone showcase -->
		<div class="relative flex flex-col items-center justify-center min-h-[480px] sm:min-h-[580px]">
			<div
				class="absolute w-[340px] h-[340px] rounded-full blur-[90px] opacity-45 pointer-events-none"
				style="background: radial-gradient(circle, var(--c-accent), transparent 68%);"
				aria-hidden="true"
			></div>

			<div class="relative w-[260px] sm:w-[292px] aspect-[360/750]">
				{#each shots as shot, i}
					<img
						src={`${base}/assets/shots/${shot.id}.webp`}
						alt={`Echo Pulse — ${shot.label}`}
						width="360"
						height="750"
						loading={i === 0 ? 'eager' : 'lazy'}
						decoding="async"
						class="absolute inset-0 w-full h-full object-contain select-none transition-all duration-700 ease-out drop-shadow-[0_35px_60px_rgba(0,0,0,0.5)] {i ===
						active
							? 'opacity-100 scale-100 translate-y-0'
							: 'opacity-0 scale-95 translate-y-2'}"
					/>
				{/each}
			</div>

			<!-- Floating info chips -->
			<div
				class="hidden sm:flex absolute top-6 -left-10 xl:-left-20 items-center gap-2.5 px-3.5 py-2.5 rounded-2xl glass-strong shadow-xl animate-float"
			>
				<span class="flex items-end gap-[3px] h-4" aria-hidden="true">
					<span class="eq-bar w-[3px] h-full rounded-full bg-accent" style="animation-delay:0s"></span>
					<span class="eq-bar w-[3px] h-full rounded-full bg-accent" style="animation-delay:.18s"></span>
					<span class="eq-bar w-[3px] h-full rounded-full bg-accent" style="animation-delay:.32s"></span>
					<span class="eq-bar w-[3px] h-full rounded-full bg-accent" style="animation-delay:.1s"></span>
				</span>
				<div class="leading-tight">
					<div class="text-[11px] font-semibold">Canvas + synced lyrics</div>
					<div class="text-[10px] text-ink3">Live background and word-by-word text</div>
				</div>
			</div>

			<div
				class="hidden sm:flex absolute bottom-16 -right-4 xl:-right-14 items-center gap-2.5 px-3.5 py-2.5 rounded-2xl glass-strong shadow-xl animate-float-slow"
				style="animation-delay:1.2s"
			>
				<span class="w-8 h-8 rounded-xl bg-accent/15 text-accent flex items-center justify-center">
					<Icon name="users" class="w-4 h-4" />
				</span>
				<div class="leading-tight">
					<div class="text-[11px] font-semibold">Listen Together</div>
					<div class="text-[10px] text-ink3">Synced rooms with friends</div>
				</div>
			</div>

			<!-- Dots -->
			<div class="mt-6 flex items-center gap-2">
				{#each shots as shot, i}
					<button
						type="button"
						class="h-1.5 rounded-full transition-all duration-300 {i === active
							? 'w-7 bg-accent'
							: 'w-2.5 bg-line2 hover:bg-accent/50'}"
						onclick={() => pick(i)}
						aria-label={`Show ${shot.label}`}
						aria-current={i === active ? 'true' : undefined}
					></button>
				{/each}
			</div>
		</div>
	</div>
</section>

<style>
	/* keep phone images crisp over the glow */
	img {
		-webkit-user-drag: none;
		user-select: none;
	}
</style>
