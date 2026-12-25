<script>
	import Icon from './Icon.svelte';

	const faqs = [
		{
			q: 'Is Echo Pulse really free?',
			a: 'Yes. Echo Pulse is free and open source under GPL-3.0. There are no ads, no subscriptions and no premium tier. Both the FOSS and Full builds are free to download and use.'
		},
		{
			q: 'Do I need a YouTube account?',
			a: 'No. You can browse, search and stream without signing in. Sign in to sync your library and playlists, use personalised data, or add several YouTube accounts. On desktop you can scan a QR code on Android to send your sign-ins across.'
		},
		{
			q: 'Which platforms are supported?',
			a: 'Android 8.0 and newer, Windows 10/11, macOS 15 or newer and Linux x86_64. The desktop app has no offline downloads, and on ARM64 Windows or Linux use the x64 build.'
		},
		{
			q: 'Where does the music come from?',
			a: 'Echo Pulse streams from YouTube Music and YouTube using their public web endpoints. It does not host or upload any audio or video files. The app is not affiliated with YouTube or Google; supporting creators with YouTube Premium is encouraged.'
		},
		{
			q: 'What is the difference between the FOSS and Full builds?',
			a: 'Both build from the same codebase. The FOSS build contains no trackers and no crash reporting. The Full build adds Sentry crash reports, Last.fm scrobbling and Google Cast support.'
		},
		{
			q: 'Are the lyrics accurate?',
			a: 'Lyrics come from Echo Pulse Lyrics, LRCLIB, BetterLyrics, Spotify and YouTube Transcript. Echo Pulse matches songs by title and duration, so some tracks may need a manual search — use “Find other lyrics” and the timing offset setting to fix sync. AI translation is optional and uses your own OpenAI, Gemini or compatible key.'
		},
		{
			q: 'Can I listen together with friends?',
			a: 'Yes. Listen Together creates a room with a short code. Friends join from their own Echo Pulse app and playback stays in sync. Rooms are also compatible with Metrolist clients.'
		},
		{
			q: 'Does Echo Pulse collect my data?',
			a: 'Your listening history and stats stay on your device. The FOSS build has no trackers and no crash reporting. The Full build sends crash reports only, and you can turn that off in Settings.'
		}
	];

	let open = $state(0);

	function toggle(i) {
		open = open === i ? -1 : i;
	}
</script>

<section id="faq" class="relative py-20 md:py-28 scroll-mt-16">
	<div class="container-x">
		<div class="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-14 items-start">
			<div class="reveal">
				<div class="eyebrow mb-4">FAQ</div>
				<h2 class="section-title">Good to <span class="text-gradient">know.</span></h2>
				<p class="mt-4 text-[15px] leading-[1.8] text-ink2 max-w-[360px]">
					Quick answers about the app, privacy and downloads. Found a bug?
					<a
						href="https://github.com/punisher-303/Echo-Pulse/issues"
						target="_blank"
						rel="noopener noreferrer"
						class="text-accent underline underline-offset-4 hover:opacity-80"
					>
						Open an issue on GitHub
					</a>.
				</p>
			</div>

			<div class="flex flex-col gap-2.5 reveal">
				{#each faqs as item, i}
					<div class="glass rounded-2xl overflow-hidden transition-colors {open === i ? 'border-accent/35' : ''}">
						<button
							type="button"
							class="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
							onclick={() => toggle(i)}
							aria-expanded={open === i}
						>
							<span class="text-[14px] font-medium">{item.q}</span>
							<span
								class="w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 {open === i
									? 'bg-accent text-[#06131c] rotate-180'
									: 'bg-panel text-ink2'}"
							>
								<Icon name="chevronDown" class="w-3.5 h-3.5" />
							</span>
						</button>
						<div
							class="grid transition-[grid-template-rows] duration-300 ease-out"
							style="grid-template-rows: {open === i ? '1fr' : '0fr'}"
						>
							<div class="overflow-hidden">
								<p class="px-5 pb-5 text-[13px] leading-[1.8] text-ink2">{item.a}</p>
							</div>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>
