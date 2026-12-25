<script>
	import { base } from '$app/paths';
	import Icon from './Icon.svelte';

	const items = [
		{ id: '03', title: 'Canvas Now Playing', desc: 'Looping Spotify Canvas fills the player behind your music.' },
		{ id: '04', title: 'Classic Now Playing', desc: 'Clean artwork, tonal controls and synced lyrics.' },
		{ id: '05', title: 'Search & explore', desc: 'Search all of YouTube and browse moods, genres and charts.' },
		{ id: '07', title: 'Word-by-word lyrics', desc: 'Romanised lyrics and AI translation, right on the lyric screen.' },
		{ id: '11', title: 'Echo Pulse Wrapped', desc: 'Your year in music, with all-time stats and top artists.' },
		{ id: '15', title: 'Listen Together', desc: 'Share a room code and listen in sync with friends.' },
		{ id: '08', title: 'Equalizer', desc: 'Ten bands, presets, AutoEq profiles and audio effects.' },
		{ id: '12', title: 'Playlists', desc: 'Beautiful playlist pages with Play and Shuffle up front.' },
		{ id: '13', title: 'Artist pages', desc: 'Portrait artist headers, popular tracks and albums.' },
		{ id: '10', title: 'Listening analytics', desc: 'On-device stats, listening clock and monthly recaps.' },
		{ id: '06', title: 'Your library', desc: 'Playlists, liked songs and downloads in one place.' },
		{ id: '09', title: 'Mixes for you', desc: 'Personal mixes built from what you play most.' },
		{ id: '14', title: 'Share lyrics', desc: 'Turn your favourite lines into a shareable image.' },
		{ id: '16', title: 'Local playlists', desc: 'Create, edit and sync playlists with YouTube Music.' },
		{ id: '17', title: 'Podcasts', desc: 'Listen to podcasts with full episode lists.' },
		{ id: '18', title: 'Find everything', desc: 'Search artists, songs and albums at high speed.' }
	];

	let strip = $state(null);
	let active = $state(-1);

	const current = $derived(active >= 0 ? items[active] : null);

	function scrollStrip(dir) {
		if (!strip) return;
		strip.scrollBy({ left: dir * 300, behavior: 'smooth' });
	}

	function open(i) {
		active = i;
	}

	function close() {
		active = -1;
	}

	function step(dir) {
		active = (active + dir + items.length) % items.length;
	}

	function onKey(e) {
		if (active < 0) return;
		if (e.key === 'Escape') close();
		else if (e.key === 'ArrowRight') step(1);
		else if (e.key === 'ArrowLeft') step(-1);
	}
</script>

<svelte:window onkeydown={onKey} />

<section id="gallery" class="relative py-20 md:py-28 scroll-mt-16">
	<div class="container-x">
		<div class="flex flex-wrap items-end justify-between gap-6 mb-8 reveal">
			<div class="max-w-[560px]">
				<div class="eyebrow mb-4">Screenshots</div>
				<h2 class="section-title">See Echo Pulse <span class="text-gradient">in action.</span></h2>
				<p class="mt-4 text-[15px] leading-[1.8] text-ink2">
					Real screens from the Android app. Tap any phone to view it larger.
				</p>
			</div>
			<div class="flex items-center gap-2">
				<button type="button" class="icon-btn w-10 h-10" onclick={() => scrollStrip(-1)} aria-label="Scroll left">
					<Icon name="chevronLeft" class="w-4.5 h-4.5" />
				</button>
				<button type="button" class="icon-btn w-10 h-10" onclick={() => scrollStrip(1)} aria-label="Scroll right">
					<Icon name="chevronRight" class="w-4.5 h-4.5" />
				</button>
			</div>
		</div>
	</div>

	<div class="pl-5 md:pl-[max(2rem,calc((100vw-1140px)/2+2rem))] reveal">
		<div class="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4 pr-5" bind:this={strip}>
			{#each items as item, i}
				<button
					type="button"
					class="group snap-start shrink-0 w-[208px] text-left rounded-[28px] glass p-3 pb-4 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/40"
					onclick={() => open(i)}
					aria-label={`Open ${item.title} screenshot`}
				>
					<img
						src={`${base}/assets/shots/${item.id}.webp`}
						alt={`Echo Pulse — ${item.title}`}
						width="360"
						height="714"
						loading="lazy"
						decoding="async"
						class="w-full h-[380px] object-contain select-none"
					/>
					<div class="px-1.5 pt-3 text-[13px] font-semibold group-hover:text-accent transition-colors">
						{item.title}
					</div>
					<div class="px-1.5 pt-0.5 text-[11px] text-ink3 line-clamp-1">{item.desc}</div>
				</button>
			{/each}
		</div>
	</div>

	{#if current}
		<div
			class="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
			role="dialog"
			aria-modal="true"
			aria-label={`${current.title} screenshot`}
			onclick={close}
			onkeydown={(e) => e.key === 'Escape' && close()}
		>
			<button type="button" class="icon-btn absolute top-5 right-5 w-10 h-10 z-10" onclick={close} aria-label="Close preview">
				<Icon name="close" class="w-4.5 h-4.5" />
			</button>
			<button
				type="button"
				class="icon-btn absolute left-3 sm:left-6 w-11 h-11 z-10"
				onclick={(e) => {
					e.stopPropagation();
					step(-1);
				}}
				aria-label="Previous screenshot"
			>
				<Icon name="chevronLeft" class="w-5 h-5" />
			</button>
			<div class="max-w-[420px] w-full text-center" onclick={(e) => e.stopPropagation()} role="presentation">
				<img
					src={`${base}/assets/shots/${current.id}.webp`}
					alt={`Echo Pulse — ${current.title}`}
					class="mx-auto max-h-[70vh] w-auto object-contain drop-shadow-2xl"
				/>
				<div class="mt-4 text-white">
					<div class="text-[15px] font-semibold">{current.title}</div>
					<div class="text-[12px] text-white/65 mt-1">{current.desc}</div>
				</div>
			</div>
			<button
				type="button"
				class="icon-btn absolute right-3 sm:right-6 w-11 h-11 z-10"
				onclick={(e) => {
					e.stopPropagation();
					step(1);
				}}
				aria-label="Next screenshot"
			>
				<Icon name="chevronRight" class="w-5 h-5" />
			</button>
		</div>
	{/if}
</section>
