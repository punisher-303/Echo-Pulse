<script>
	import { downloads } from '$lib/downloads.svelte.js';
	import Icon from './Icon.svelte';

	const fallback = {
		tag: 'v4.9.1',
		name: 'Echo Pulse 4.9.1',
		published_at: '2026-12-17T09:57:39Z',
		html_url: downloads.releases,
		body: `#Changes
- Built-in update downloader added, since YouTube Music changes affected the Play Store build
- Improved system performance and DNS changer with Cloudflare, Google DNS and more
- Lots of additional features added
#Fixes
- Library crash fixed
- Windows unknown crash popup fixed
- Third-party update system`
	};

	const release = $derived(downloads.release || fallback);

	function escapeHtml(s) {
		return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
	}

	function inline(s) {
		return escapeHtml(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
	}

	const sections = $derived.by(() => {
		const body = (release.body || '').replace(/\r/g, '');
		const out = [];
		let cur = { title: 'Highlights', items: [] };
		for (const raw of body.split('\n')) {
			const line = raw.trim();
			if (!line) continue;
			if (/^#{1,3}\s+/.test(line)) {
				const title = line.replace(/^#{1,3}\s+/, '').trim();
				if (/^echo pulse\b/i.test(title)) continue;
				if (cur.items.length) out.push(cur);
				cur = { title, items: [] };
			} else if (/^[-•*]\s+/.test(line)) {
				cur.items.push(line.replace(/^[-•*]\s+/, ''));
			} else if (line.length > 3) {
				cur.items.push(line);
			}
		}
		if (cur.items.length) out.push(cur);
		return out;
	});

	function formatDate(value) {
		if (!value) return '';
		try {
			return new Date(value).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
		} catch {
			return '';
		}
	}
</script>

<section id="releases" class="relative py-20 md:py-28 scroll-mt-16">
	<div class="container-x">
		<div class="max-w-[640px] mb-8 md:mb-10 reveal">
			<div class="eyebrow mb-4">Releases</div>
			<h2 class="section-title">What’s new in <span class="text-gradient">Echo Pulse.</span></h2>
			<p class="mt-4 text-[15px] leading-[1.8] text-ink2">
				Actively maintained and updated often. The latest notes are fetched live from GitHub.
			</p>
		</div>

		<div class="glass rounded-[28px] p-5 sm:p-8 reveal">
			<div class="grid md:grid-cols-[220px_1fr] gap-7 md:gap-10">
				<div>
					<div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/15 text-accent text-[11px] font-semibold mb-3">
						<span class="relative flex h-1.5 w-1.5">
							<span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-70"></span>
							<span class="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent"></span>
						</span>
						Latest release
					</div>
					<div class="text-[30px] font-semibold tracking-[-0.03em] leading-none">
						{release.tag ?? release.name}
					</div>
					<div class="mt-2 text-[12.5px] text-ink3">{formatDate(release.published_at)}</div>

					<div class="mt-6 flex flex-col gap-2.5">
						<a
							href={release.html_url}
							target="_blank"
							rel="noopener noreferrer"
							class="btn btn-ghost h-10 px-4 text-[13px] w-fit"
						>
							<Icon name="github" class="w-4 h-4" />
							Full changelog
						</a>
						<a
							href={downloads.releases}
							target="_blank"
							rel="noopener noreferrer"
							class="text-[12.5px] text-accent hover:underline underline-offset-4 w-fit inline-flex items-center gap-1.5"
						>
							All releases
							<Icon name="external" class="w-3.5 h-3.5" />
						</a>
					</div>
				</div>

				<div class="border-t md:border-t-0 md:border-l border-line pt-6 md:pt-0 md:pl-10">
					{#if sections.length}
						<div class="space-y-6 max-h-[380px] overflow-y-auto pr-2 no-scrollbar">
							{#each sections as sec}
								<div>
									<h3 class="font-mono text-[10.5px] uppercase tracking-[0.18em] text-accent mb-2.5">{sec.title}</h3>
									<ul class="space-y-2">
										{#each sec.items as item}
											<li class="flex gap-2.5 text-[13px] leading-[1.7] text-ink2">
												<span class="mt-[9px] w-1.5 h-1.5 rounded-full bg-accent/70 shrink-0"></span>
												<span>{@html inline(item)}</span>
											</li>
										{/each}
									</ul>
								</div>
							{/each}
						</div>
					{:else}
						<p class="text-[13px] text-ink2">
							See the full notes for this release on GitHub.
						</p>
					{/if}
				</div>
			</div>
		</div>
	</div>
</section>
