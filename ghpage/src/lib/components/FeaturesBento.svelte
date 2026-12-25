<script>
	import Icon from './Icon.svelte';

	const categories = ['All', 'Playback', 'Lyrics', 'Discovery', 'Library', 'Desktop', 'Personalise', 'Open source'];

	const features = [
		{
			cat: 'Playback',
			icon: 'stream',
			title: 'Ad-free streaming',
			desc: 'Play music from YouTube Music and YouTube with no ads, in the background, from Home, Charts, Podcasts, Moods & Genres or search.'
		},
		{
			cat: 'Playback',
			icon: 'play',
			title: 'Spotify Canvas & video',
			desc: 'Animated album art and looping Canvas behind the player. Switch to 1080p video with subtitles whenever you want it.'
		},
		{
			cat: 'Playback',
			icon: 'sliders',
			title: '10-band equalizer',
			desc: 'Presets, AutoEq headphone profiles, Delay and Reverb effects — or your phone’s own system equalizer on Android.'
		},
		{
			cat: 'Playback',
			icon: 'shuffle',
			title: 'Crossfade & AutoMix',
			desc: 'DJ-style crossfade from 1 to 15 seconds, AutoMix transitions and playback speed controls.'
		},
		{
			cat: 'Lyrics',
			icon: 'lyrics',
			title: 'Word-by-word lyrics',
			desc: 'Apple Music-style lyrics with a light on every word, romanisation for 12 languages, timing offset and shareable lyric images.'
		},
		{
			cat: 'Lyrics',
			icon: 'sparkles',
			title: 'Smart lyric search',
			desc: 'Echo Pulse Lyrics, LRCLIB, BetterLyrics, Spotify and YouTube Transcript — plus AI translation with your own key.'
		},
		{
			cat: 'Discovery',
			icon: 'radio',
			title: 'Radio builder & AI picks',
			desc: 'Build a radio from artists, songs and genres, ask AI for song suggestions and get a readable summary of your taste.'
		},
		{
			cat: 'Discovery',
			icon: 'chart',
			title: 'Echo Pulse Wrapped',
			desc: 'Your year in music and monthly recap playlists, on-device analytics, a listening clock and a shareable listening receipt.'
		},
		{
			cat: 'Discovery',
			icon: 'globe',
			title: 'Charts, podcasts & live stations',
			desc: 'Daily global charts, podcasts, moods and genres, and YouTube Music live stations.'
		},
		{
			cat: 'Library',
			icon: 'download',
			title: 'Offline & Smart downloads',
			desc: 'Cache songs for offline listening, bulk-download whole playlists and let Smart downloads keep the music you love ready.'
		},
		{
			cat: 'Library',
			icon: 'library',
			title: 'Your library, synced',
			desc: 'Import playlists from Spotify and other apps, customise playlists and sync them with YouTube Music. Multiple accounts welcome.'
		},
		{
			cat: 'Library',
			icon: 'users',
			title: 'Listen Together',
			desc: 'Shared rooms that play in sync with your friends. Compatible with rooms created in Metrolist.'
		},
		{
			cat: 'Personalise',
			icon: 'palette',
			title: 'Themes that match',
			desc: 'Light, Dark and AMOLED, dynamic colour from your wallpaper or a custom seed, and liquid-glass sheets throughout the app.'
		},
		{
			cat: 'Personalise',
			icon: 'widgets',
			title: 'Widgets & Android Auto',
			desc: 'Turntable, playlist and listening-insight widgets on your home screen, plus a feature-rich Android Auto screen.'
		},
		{
			cat: 'Playback',
			icon: 'cast',
			title: 'Cast & output picker',
			desc: 'Pick a speaker, headphones or Cast device without moving other apps’ audio. Chromecast support is in the Full build.'
		},
		{
			cat: 'Personalise',
			icon: 'shield',
			title: 'Cleaner listening',
			desc: 'SponsorBlock skips sponsors, Return YouTube Dislike restores the count, and a sleep timer ends the night.'
		},
		{
			cat: 'Personalise',
			icon: 'heart',
			title: 'Community features',
			desc: 'Last.fm scrobbling, Discord Rich Presence, song recognition, YouTube comments and notifications from artists you follow.'
		},
		{
			cat: 'Library',
			icon: 'search',
			title: 'Find everything',
			desc: 'Search all of YouTube, recognise what is playing around you, and browse comments, artists and playlists without leaving the app.'
		},
		{
			cat: 'Desktop',
			icon: 'desktop',
			title: 'Built for desktop',
			desc: 'Windows SMTC, an always-on-top mini player, a library sidebar, fullscreen lyrics and libmpv playback on Windows, macOS and Linux.'
		},
		{
			cat: 'Desktop',
			icon: 'qr',
			title: 'Scan to sign in',
			desc: 'Scan a QR code on Android to send your YouTube, Spotify, Discord and Last.fm sign-ins straight to the desktop app.'
		},
		{
			cat: 'Open source',
			icon: 'code',
			title: 'Free and open code',
			desc: 'GPL-3.0 code on GitHub, built with Compose Multiplatform in Kotlin. Open an issue, read the code or build it yourself.'
		},
		{
			cat: 'Open source',
			icon: 'shield',
			title: 'FOSS or Full — you choose',
			desc: 'Both builds are free. The FOSS build has zero tracking. The Full build adds Sentry crash reports, Last.fm scrobbling and Cast.'
		}
	];

	let activeCat = $state('All');
	const filtered = $derived(activeCat === 'All' ? features : features.filter((f) => f.cat === activeCat));

	function spotlight(node) {
		const move = (e) => {
			const rect = node.getBoundingClientRect();
			node.style.setProperty('--mx', `${e.clientX - rect.left}px`);
			node.style.setProperty('--my', `${e.clientY - rect.top}px`);
		};
		node.addEventListener('pointermove', move, { passive: true });
		return {
			destroy() {
				node.removeEventListener('pointermove', move);
			}
		};
	}
</script>

<section id="features" class="relative py-20 md:py-28 scroll-mt-16">
	<div class="container-x">
		<div class="max-w-[640px] mb-8 md:mb-10 reveal">
			<div class="eyebrow mb-4">What’s inside</div>
			<h2 class="section-title">
				Everything you need.<br class="hidden sm:block" />
				<span class="text-gradient">Nothing you don’t.</span>
			</h2>
			<p class="mt-4 text-[15px] leading-[1.8] text-ink2">
				A music player that grew into a whole listening home. Pick a category and explore what Echo Pulse can do.
			</p>
		</div>

		<div class="flex flex-wrap gap-2 mb-7 reveal">
			{#each categories as cat}
				<button
					type="button"
					class="px-3.5 py-1.5 rounded-full text-[12px] font-medium border transition-all {activeCat === cat
						? 'bg-accent text-[#06131c] border-transparent shadow-[0_8px_20px_-10px_var(--c-accent)]'
						: 'glass text-ink2 hover:text-ink hover:border-accent/35'}"
					onclick={() => (activeCat = cat)}
					aria-pressed={activeCat === cat}
				>
					{cat}
				</button>
			{/each}
		</div>

		{#key activeCat}
			<div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
				{#each filtered as f, i}
					<article
						use:spotlight
						class="spotlight glass rounded-3xl p-5 sm:p-6 flex flex-col card-in"
						style="animation-delay: {Math.min(i * 35, 350)}ms"
					>
						<div
							class="w-11 h-11 rounded-2xl flex items-center justify-center mb-4 text-accent shrink-0"
							style="background: color-mix(in srgb, var(--c-accent) 14%, transparent);"
						>
							<Icon name={f.icon} class="w-5 h-5" />
						</div>
						<h3 class="text-[15.5px] font-semibold tracking-[-0.01em]">{f.title}</h3>
						<p class="mt-2 text-[13px] leading-[1.7] text-ink2">{f.desc}</p>
						<div class="mt-auto pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-ink3">{f.cat}</div>
					</article>
				{/each}
			</div>
		{/key}
	</div>
</section>
