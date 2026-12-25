<script>
	import { downloads } from '$lib/downloads.svelte.js';
	import Icon from './Icon.svelte';

	let activeOS = $state('windows');

	const systems = $derived([
		{
			id: 'windows',
			label: 'Windows',
			req: 'Windows 10 / 11 · x64',
			note: 'Install from the Microsoft Store, or grab the offline installer from GitHub Releases.',
			cta: 'Get for Windows',
			url: downloads.windows
		},
		{
			id: 'mac',
			label: 'macOS',
			req: 'macOS 15 or newer',
			note: 'Download the .dmg from GitHub Releases. Apple Silicon and Intel builds are provided.',
			cta: 'Get for macOS',
			url: downloads.mac
		},
		{
			id: 'linux',
			label: 'Linux',
			req: 'x86_64 · glibc 2.34+',
			note: 'Portable build from GitHub Releases. Runs on Ubuntu 22.04, Debian 11 and newer.',
			cta: 'Get for Linux',
			url: downloads.linux
		}
	]);

	const active = $derived(systems.find((s) => s.id === activeOS) ?? systems[0]);

	const quickPicks = [
		{ title: 'Midnight Drive', artist: 'Neon Atlas', grad: 'linear-gradient(135deg,#8ecae6,#3b6fd4)' },
		{ title: 'Paper Skies', artist: 'Lumen', grad: 'linear-gradient(135deg,#ffb07c,#ff5f7a)' },
		{ title: 'Slow Bloom', artist: 'Violet Skies', grad: 'linear-gradient(135deg,#c4b5fd,#7c5cff)' },
		{ title: 'Afterglow', artist: 'Solstice', grad: 'linear-gradient(135deg,#ffd166,#ef476f)' },
		{ title: 'Tape Dreams', artist: 'Paper Tides', grad: 'linear-gradient(135deg,#7ee0b8,#0f766e)' },
		{ title: 'Glass Hours', artist: 'Meridian', grad: 'linear-gradient(135deg,#93c5fd,#1d4ed8)' }
	];

	const favorites = [
		{ title: 'Midnight Drive', sub: 'Neon Atlas', grad: 'linear-gradient(140deg,#a5dcf0,#3b6fd4 55%,#0f1830)' },
		{ title: 'Slow Bloom', sub: 'Violet Skies', grad: 'linear-gradient(140deg,#ffd1a6,#ff5f7a 55%,#2b1636)' },
		{ title: 'Tape Dreams', sub: 'Paper Tides', grad: 'linear-gradient(140deg,#b8f2dc,#0f766e 55%,#0b1f1a)' }
	];

	const desktopPerks = [
		{
			icon: 'monitor',
			title: 'Mini player',
			desc: 'Always-on-top, resizable and draggable. Keep music close while you work.'
		},
		{
			icon: 'qr',
			title: 'QR sign-in sync',
			desc: 'Scan a code on Android to move your YouTube, Spotify, Discord and Last.fm sign-ins to desktop.'
		},
		{
			icon: 'sliders',
			title: 'System media controls',
			desc: 'Windows SMTC, Linux MPRIS and macOS Now Playing with title, artist and artwork.'
		},
		{
			icon: 'desktop',
			title: 'Fullscreen & sidebar',
			desc: 'Library sidebar, fullscreen lyrics and a scroll-long-text toggle. Playback runs on libmpv.'
		}
	];
</script>

<section id="desktop" class="relative py-20 md:py-28 scroll-mt-16">
	<div class="container-x">
		<div class="max-w-[640px] mb-8 md:mb-10 reveal">
			<div class="eyebrow mb-4">On the big screen</div>
			<h2 class="section-title">
				Desktop music that <span class="text-gradient">feels native.</span>
			</h2>
			<p class="mt-4 text-[15px] leading-[1.8] text-ink2">
				The same library, lyrics and Canvas, rebuilt for Windows, macOS and Linux with Compose Multiplatform and
				libmpv. Note: desktop has no offline downloads.
			</p>
		</div>

		<!-- Desktop window mockup -->
		<div class="glass rounded-[28px] p-2.5 sm:p-3 reveal">
			<div class="rounded-[22px] overflow-hidden border border-white/10 bg-[#070a0e] text-[#eef4fa] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] select-none">
				<!-- window chrome -->
				<div class="h-9 px-4 flex items-center justify-between bg-[#0c1016] border-b border-white/[0.06]">
					<div class="flex items-center gap-1.5">
						<span class="w-2.5 h-2.5 rounded-full bg-[#ff5f57]"></span>
						<span class="w-2.5 h-2.5 rounded-full bg-[#febc2e]"></span>
						<span class="w-2.5 h-2.5 rounded-full bg-[#28c840]"></span>
					</div>
					<div class="text-[10px] font-medium text-white/60">Echo Pulse</div>
					<div class="font-mono text-[8px] uppercase tracking-[0.14em] text-white/35 hidden sm:block">libmpv · Desktop</div>
				</div>

				<div class="flex min-h-[400px] sm:min-h-[430px]">
					<!-- sidebar -->
					<aside class="hidden md:flex w-[178px] shrink-0 flex-col gap-1 border-r border-white/[0.06] bg-[#090d12] p-3">
						<div class="flex items-center gap-1.5 px-1 mb-1.5">
							<span class="w-4 h-4 rounded-md bg-[#ff314b]"></span>
							<span class="text-[10px] font-semibold">Echo Pulse</span>
						</div>
						<div class="flex items-center gap-2 px-2.5 py-1.5 rounded-full bg-white/[0.07] border border-white/[0.06] text-[10px] font-medium">
							<Icon name="home" class="w-3 h-3 text-[#8ecae6]" /> Home
						</div>
						<div class="flex items-center gap-2 px-2.5 py-1.5 text-[10px] text-white/55">
							<Icon name="mix" class="w-3 h-3" /> Mix
						</div>
						<div class="flex items-center gap-2 px-2.5 py-1.5 text-[10px] text-white/55">
							<Icon name="chart" class="w-3 h-3" /> Analytics
						</div>
						<div class="flex items-center gap-2 px-2.5 py-1.5 text-[10px] text-white/55">
							<Icon name="search" class="w-3 h-3" /> Search
						</div>

						<div class="mt-3 px-1 text-[8px] uppercase tracking-[0.16em] text-white/35">Your library</div>
						{#each [{ n: 'Favorite', s: '81 songs', g: 'linear-gradient(135deg,#ff4081,#c2185b)', i: 'heart' }, { n: 'Downloaded', s: '46 songs', g: 'linear-gradient(135deg,#8ecae6,#1d4ed8)', i: 'download' }, { n: 'Most Played', s: '50 songs', g: 'linear-gradient(135deg,#5fd6ad,#0f766e)', i: 'chart' }] as lib}
							<div class="flex items-center gap-2 px-1 py-1">
								<span class="w-6 h-6 rounded-lg flex items-center justify-center shrink-0" style="background:{lib.g}">
									<Icon name={lib.i} class="w-3 h-3 text-white/90" />
								</span>
								<span class="flex flex-col leading-tight min-w-0">
									<span class="text-[9.5px] font-medium truncate">{lib.n}</span>
									<span class="text-[8px] text-white/40 truncate"># Playlist · {lib.s}</span>
								</span>
							</div>
						{/each}

						<div class="mt-3 px-1 text-[8px] uppercase tracking-[0.16em] text-white/35">Artists</div>
						{#each [{ n: 'Neon Atlas', g: 'linear-gradient(135deg,#8ecae6,#3b6fd4)' }, { n: 'Lumen', g: 'linear-gradient(135deg,#ffb07c,#ff5f7a)' }, { n: 'Violet Skies', g: 'linear-gradient(135deg,#c4b5fd,#7c5cff)' }, { n: 'Paper Tides', g: 'linear-gradient(135deg,#7ee0b8,#0f766e)' }] as artist}
							<div class="flex items-center gap-2 px-1 py-1">
								<span class="w-5.5 h-5.5 rounded-full shrink-0" style="background:{artist.g}"></span>
								<span class="text-[9.5px] text-white/75 truncate">{artist.n}</span>
							</div>
						{/each}
					</aside>

					<!-- main -->
					<div class="flex-1 min-w-0 flex flex-col p-3 sm:p-4 gap-3">
						<div class="flex items-center justify-between gap-2">
							<div class="flex items-center gap-2">
								<span class="w-6 h-6 rounded-full bg-white/10"></span>
								<span class="px-3 py-1 rounded-full text-[9px] font-medium bg-[#8ecae6] text-[#06131c]">All</span>
								<span class="px-3 py-1 rounded-full text-[9px] text-white/60 border border-white/10">Mood</span>
							</div>
							<div class="flex items-center gap-1.5 text-white/50">
								<span class="w-6 h-6 rounded-full border border-white/10 flex items-center justify-center">
									<Icon name="plus" class="w-3 h-3" />
								</span>
								<span class="w-6 h-6 rounded-full border border-white/10 flex items-center justify-center">
									<Icon name="settings" class="w-3 h-3" />
								</span>
							</div>
						</div>

						<div>
							<div class="text-[8px] uppercase tracking-[0.18em] text-white/35">Let’s start with a radio</div>
							<div class="flex items-baseline justify-between mt-1">
								<h3 class="text-[15px] font-semibold tracking-[-0.02em]">Quick picks</h3>
								<span class="text-[9px] text-[#8ecae6]">Play all</span>
							</div>
							<div class="grid grid-cols-2 gap-x-4 gap-y-2 mt-2.5">
								{#each quickPicks as song}
									<div class="flex items-center gap-2 min-w-0">
										<span class="w-8 h-8 rounded-md shrink-0" style="background:{song.grad}"></span>
										<span class="min-w-0 leading-tight">
											<span class="block text-[10px] font-medium truncate">{song.title}</span>
											<span class="block text-[8.5px] text-white/45 truncate">{song.artist}</span>
										</span>
									</div>
								{/each}
							</div>
						</div>

						<div>
							<h3 class="text-[12.5px] font-semibold tracking-[-0.015em] mb-2">Forgotten favorites</h3>
							<div class="grid grid-cols-3 gap-2.5">
								{#each favorites as fav}
									<div class="relative aspect-[1.05] rounded-xl overflow-hidden" style="background:{fav.grad}">
										<div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"></div>
										<div class="absolute bottom-2 left-2.5 right-2 leading-tight">
											<div class="text-[10px] font-semibold">{fav.title}</div>
											<div class="text-[8px] text-white/60">{fav.sub}</div>
										</div>
									</div>
								{/each}
							</div>
						</div>

						<!-- mini player -->
						<div class="mt-auto hidden sm:flex items-center gap-3 px-3 py-2 rounded-2xl bg-white/[0.06] border border-white/[0.07] backdrop-blur">
							<span class="w-8 h-8 rounded-lg shrink-0" style="background:linear-gradient(135deg,#a5dcf0,#3b6fd4)"></span>
							<span class="leading-tight min-w-0 w-20">
								<span class="block text-[9.5px] font-medium truncate">Midnight Drive</span>
								<span class="block text-[8px] text-white/45 truncate">Neon Atlas</span>
							</span>
							<span class="flex items-center gap-2 text-white/70 ml-1">
								<Icon name="prev" class="w-3.5 h-3.5" />
								<Icon name="pause" class="w-3.5 h-3.5 text-[#8ecae6]" />
								<Icon name="next" class="w-3.5 h-3.5" />
							</span>
							<span class="flex-1 h-1 rounded-full bg-white/15 relative overflow-hidden mx-2">
								<span class="absolute inset-y-0 left-0 w-[38%] bg-[#8ecae6] rounded-full"></span>
							</span>
							<span class="text-[8px] font-mono text-white/45">1:14</span>
							<Icon name="volume" class="w-3 h-3 text-white/45" />
						</div>
					</div>

					<!-- now playing panel -->
					<div class="hidden lg:block w-[214px] shrink-0 border-l border-white/[0.06] p-2.5">
						<div class="relative h-full rounded-2xl overflow-hidden flex flex-col justify-between p-3" style="background:linear-gradient(165deg,#a5dcf0 0%,#3b6fd4 36%,#081222 74%)">
							<div class="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15"></div>
							<div class="relative z-10 flex items-center justify-between text-white/80">
								<Icon name="chevronLeft" class="w-3.5 h-3.5" />
								<span class="flex items-center gap-2">
									<Icon name="cast" class="w-3.5 h-3.5" />
									<Icon name="dots" class="w-3.5 h-3.5" />
								</span>
							</div>
							<div class="relative z-10 mt-auto">
								<div class="text-[13px] font-semibold tracking-[-0.02em]">Midnight Drive</div>
								<div class="text-[9.5px] text-white/65 mb-2.5">Neon Atlas</div>
								<div class="space-y-1.5 mb-3">
									<p class="text-[9px] text-white/45">City lights are breathing slow</p>
									<p class="text-[10px] font-medium text-[#8ecae6]">Every echo pulls me close</p>
									<p class="text-[9px] text-white/45">Turn the volume up tonight</p>
								</div>
								<div class="flex items-center justify-between px-2.5 py-2 rounded-full bg-white/10 border border-white/15 backdrop-blur">
									<Icon name="shuffle" class="w-3 h-3 text-white/60" />
									<Icon name="prev" class="w-3.5 h-3.5 text-white/80" />
									<span class="w-6 h-6 rounded-full bg-white text-[#0b0f14] flex items-center justify-center">
										<Icon name="pause" class="w-3 h-3" />
									</span>
									<Icon name="next" class="w-3.5 h-3.5 text-white/80" />
									<Icon name="repeat" class="w-3 h-3 text-white/60" />
								</div>
								<div class="mt-2 flex items-center justify-center gap-1 text-[8px] text-white/45">
									<Icon name="devices" class="w-3 h-3" /> System default
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>

		<!-- OS switch -->
		<div class="mt-6 grid lg:grid-cols-[auto_1fr] gap-5 items-center reveal">
			<div class="inline-flex p-1 rounded-full glass gap-1 w-fit mx-auto lg:mx-0">
				{#each systems as sys}
					<button
						type="button"
						class="px-4 py-2 rounded-full text-[12.5px] font-medium transition-all {activeOS === sys.id
							? 'bg-accent text-[#06131c]'
							: 'text-ink2 hover:text-ink'}"
						onclick={() => (activeOS = sys.id)}
						aria-pressed={activeOS === sys.id}
					>
						{sys.label}
					</button>
				{/each}
			</div>
			<div class="glass rounded-2xl px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
				<div class="min-w-0">
					<div class="text-[13px] font-semibold">{active.req}</div>
					<div class="text-[12.5px] text-ink2 mt-0.5">{active.note}</div>
				</div>
				<a href={active.url} target="_blank" rel="noopener noreferrer" class="btn btn-primary h-10 px-5 text-[13px] shrink-0">
					<Icon name="download" class="w-4 h-4" />
					{active.cta}
				</a>
			</div>
		</div>

		<!-- Perks -->
		<div class="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 reveal">
			{#each desktopPerks as perk}
				<div class="glass rounded-2xl p-5">
					<span
						class="w-9 h-9 rounded-xl flex items-center justify-center text-accent mb-3"
						style="background: color-mix(in srgb, var(--c-accent) 14%, transparent);"
					>
						<Icon name={perk.icon} class="w-4.5 h-4.5" />
					</span>
					<h3 class="text-[13.5px] font-semibold">{perk.title}</h3>
					<p class="mt-1.5 text-[12px] leading-[1.65] text-ink2">{perk.desc}</p>
				</div>
			{/each}
		</div>
	</div>
</section>
