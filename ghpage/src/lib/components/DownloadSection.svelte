<script>
	import { base } from '$app/paths';
	import { downloads, primaryDownload } from '$lib/downloads.svelte.js';
	import Icon from './Icon.svelte';
	import DownloadDropdown from './DownloadDropdown.svelte';

	const cards = $derived([
		{
			icon: 'stream',
			meta: 'Android · 8.0+',
			title: 'Google Play',
			desc: 'Install from Google Play for automatic updates, or grab the APK directly from GitHub.',
			primary: { label: 'Google Play', url: downloads.androidStore },
			secondary: { label: 'Direct APK', url: downloads.androidApk }
		},
		{
			icon: 'desktop',
			meta: 'Windows · 10 / 11 x64',
			title: 'Windows',
			desc: 'Install from the Microsoft Store, or download the installer bundle from GitHub Releases.',
			primary: { label: 'Microsoft Store', url: downloads.windows },
			secondary: { label: 'GitHub Releases', url: downloads.releases }
		},
		{
			icon: 'desktop',
			meta: 'macOS · 15+',
			title: 'macOS',
			desc: 'DMG builds for Apple Silicon and Intel live on GitHub Releases.',
			primary: { label: 'Download .dmg', url: downloads.mac }
		},
		{
			icon: 'desktop',
			meta: 'Linux · x86_64',
			title: 'Linux',
			desc: 'Portable Linux build. Runs on Ubuntu 22.04, Debian 11 and newer.',
			primary: { label: 'Download for Linux', url: downloads.linux }
		},
		{
			icon: 'github',
			meta: 'GPL-3.0 · Kotlin',
			title: 'Source code',
			desc: 'Built with Compose Multiplatform. Read the code, open an issue or build it yourself.',
			primary: { label: 'View on GitHub', url: downloads.source }
		},
		{
			icon: 'download',
			meta: 'All versions',
			title: 'All releases',
			desc: 'Older versions, APKs, DMGs, AppImages and full release notes.',
			primary: { label: 'Browse releases', url: downloads.releases }
		}
	]);
</script>

<section id="download" class="relative py-20 md:py-28 scroll-mt-16">
	<div class="container-x">
		<div class="glass rounded-[34px] overflow-hidden reveal">
			<!-- CTA banner -->
			<div class="relative px-6 py-10 sm:py-14 text-center border-b border-line overflow-hidden">
				<div
					class="absolute -top-32 left-1/2 -translate-x-1/2 w-[560px] h-[300px] rounded-full blur-[90px] opacity-40 pointer-events-none"
					style="background: radial-gradient(ellipse, var(--c-accent), transparent 70%);"
					aria-hidden="true"
				></div>
				<div class="relative">
					<div class="flex justify-center mb-5">
						<img
							src={`${base}/assets/icon.png`}
							alt="Echo Pulse app icon"
							class="w-16 h-16 rounded-[20px] shadow-[0_18px_40px_-14px_color-mix(in_srgb,var(--c-accent)_70%,transparent)]"
							width="64"
							height="64"
						/>
					</div>
					<div class="eyebrow mb-3">Download</div>
					<h2 class="section-title">Get Echo Pulse <span class="text-gradient">for free.</span></h2>
					<p class="mt-4 text-[14.5px] leading-[1.8] text-ink2 max-w-[520px] mx-auto">
						No account needed to start listening. Free forever, no ads, and open source.
					</p>
					<div class="mt-7 flex flex-wrap items-center justify-center gap-3">
						<DownloadDropdown align="center" size="lg" label={primaryDownload().label} />
						<a
							href={downloads.releases}
							target="_blank"
							rel="noopener noreferrer"
							class="btn btn-ghost h-13 px-6 text-[14px]"
						>
							<Icon name="github" class="w-4.5 h-4.5" />
							All releases
						</a>
					</div>
					<div class="mt-4 text-[11.5px] text-ink3">
						Latest version <span class="font-mono text-ink2">{downloads.version}</span>
					</div>
				</div>
			</div>

			<!-- Platform cards -->
			<div class="p-4 sm:p-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
				{#each cards as card}
					<div class="rounded-3xl border border-line bg-panel2/40 p-5 flex flex-col gap-3 transition-colors hover:border-accent/35">
						<div class="flex items-center justify-between gap-2">
							<span
								class="w-10 h-10 rounded-2xl flex items-center justify-center text-accent"
								style="background: color-mix(in srgb, var(--c-accent) 14%, transparent);"
							>
								<Icon name={card.icon} class="w-4.5 h-4.5" />
							</span>
							<span class="font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink3">{card.meta}</span>
						</div>
						<h3 class="text-[16px] font-semibold tracking-[-0.01em]">{card.title}</h3>
						<p class="text-[12.5px] leading-[1.7] text-ink2">{card.desc}</p>
						<div class="mt-auto pt-2 flex flex-wrap items-center gap-2">
							<a
								href={card.primary.url}
								target="_blank"
								rel="noopener noreferrer"
								class="btn btn-primary h-9 px-4 text-[12.5px]"
							>
								<Icon name="download" class="w-3.5 h-3.5" />
								{card.primary.label}
							</a>
							{#if card.secondary}
								<a
									href={card.secondary.url}
									target="_blank"
									rel="noopener noreferrer"
									class="btn btn-ghost h-9 px-3.5 text-[12px]"
								>
									{card.secondary.label}
									<Icon name="external" class="w-3 h-3" />
								</a>
							{/if}
						</div>
					</div>
				{/each}
			</div>

			<div class="px-5 sm:px-8 pb-6 pt-1 text-[11.5px] leading-[1.8] text-ink3 text-center sm:text-left">
				Verify downloads only at <a href={downloads.releases} target="_blank" rel="noopener noreferrer" class="text-ink2 underline underline-offset-2 hover:text-accent">github.com/punisher-303/Echo-Pulse/releases</a>,
				Google Play, the Microsoft Store or this page. Echo Pulse is not affiliated with YouTube or Google — please support
				creators with YouTube Premium.
			</div>
		</div>
	</div>
</section>
