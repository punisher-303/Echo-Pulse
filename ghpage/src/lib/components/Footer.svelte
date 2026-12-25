<script>
	import { base } from '$app/paths';
	import { downloads } from '$lib/downloads.svelte.js';
	import Icon from './Icon.svelte';

	const year = new Date().getFullYear();
</script>

<footer class="relative border-t border-line mt-6">
	<div class="container-x py-12">
		<div class="grid sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr] gap-10">
			<div>
				<a href="#overview" class="flex items-center gap-2.5 w-fit">
					<img src={`${base}/assets/icon.png`} alt="" class="w-9 h-9 rounded-xl" width="36" height="36" />
					<span class="text-[17px] font-semibold tracking-[-0.02em]">Echo<span class="text-accent">Pulse</span></span>
				</a>
				<p class="mt-4 text-[13px] leading-[1.8] text-ink2 max-w-[320px]">
					Free, open-source music for Android and Desktop. Ad-free streaming, synced lyrics and a player that looks the
					way you want.
				</p>
				<div class="mt-5 flex items-center gap-2">
					<a
						href={downloads.source}
						target="_blank"
						rel="noopener noreferrer"
						class="icon-btn w-9 h-9"
						aria-label="GitHub repository"
					>
						<Icon name="github" class="w-4 h-4" />
					</a>
					<a
						href={downloads.releases}
						target="_blank"
						rel="noopener noreferrer"
						class="icon-btn w-9 h-9"
						aria-label="Releases"
					>
						<Icon name="download" class="w-4 h-4" />
					</a>
					<a
						href="https://github.com/punisher-303/Echo-Pulse/issues"
						target="_blank"
						rel="noopener noreferrer"
						class="icon-btn w-9 h-9"
						aria-label="Issues"
					>
						<Icon name="lyrics" class="w-4 h-4" />
					</a>
				</div>
			</div>

			<div>
				<div class="font-mono text-[10px] uppercase tracking-[0.18em] text-ink3 mb-4">Explore</div>
				<ul class="space-y-2.5 text-[13px]">
					<li><a href="#experience" class="text-ink2 hover:text-accent transition-colors">Experience</a></li>
					<li><a href="#features" class="text-ink2 hover:text-accent transition-colors">Features</a></li>
					<li><a href="#desktop" class="text-ink2 hover:text-accent transition-colors">Desktop app</a></li>
					<li><a href="#gallery" class="text-ink2 hover:text-accent transition-colors">Screenshots</a></li>
					<li><a href="#releases" class="text-ink2 hover:text-accent transition-colors">Releases</a></li>
					<li><a href="#download" class="text-ink2 hover:text-accent transition-colors">Download</a></li>
				</ul>
			</div>

			<div>
				<div class="font-mono text-[10px] uppercase tracking-[0.18em] text-ink3 mb-4">Project</div>
				<ul class="space-y-2.5 text-[13px]">
					<li>
						<a href={downloads.source} target="_blank" rel="noopener noreferrer" class="text-ink2 hover:text-accent transition-colors">GitHub repository</a>
					</li>
					<li>
						<a href={downloads.releases} target="_blank" rel="noopener noreferrer" class="text-ink2 hover:text-accent transition-colors">Releases</a>
					</li>
					<li>
						<a href="https://github.com/punisher-303/Echo-Pulse/issues" target="_blank" rel="noopener noreferrer" class="text-ink2 hover:text-accent transition-colors">Report a bug</a>
					</li>
					<li>
						<a href="https://github.com/punisher-303/Echo-Pulse/blob/main/LICENSE" target="_blank" rel="noopener noreferrer" class="text-ink2 hover:text-accent transition-colors">GPL-3.0 license</a>
					</li>
					<li>
						<a href="https://github.com/maxrave-dev/SimpMusic" target="_blank" rel="noopener noreferrer" class="text-ink2 hover:text-accent transition-colors">Based on SimpMusic</a>
					</li>
				</ul>
			</div>
		</div>

		<div class="hairline my-8"></div>

		<div class="flex flex-col sm:flex-row items-center justify-between gap-3 text-[11.5px] text-ink3">
			<span>© {year} Echo Pulse · Free &amp; open source under GPL-3.0</span>
			<span class="text-center sm:text-right">
				Based on SimpMusic by maxrave-dev · Not affiliated with YouTube or Google.
			</span>
		</div>
	</div>
</footer>
