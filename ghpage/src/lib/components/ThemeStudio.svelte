<script>
	import { theme, MODES, ACCENTS } from '$lib/theme.svelte.js';
	import Icon from './Icon.svelte';

	const styles = [
		{ id: 'classic', label: 'Classic', hint: 'Clean and familiar' },
		{ id: 'expressive', label: 'Expressive', hint: 'Material 3 pills' },
		{ id: 'apple', label: 'Apple Music', hint: 'Big canvas lyrics' }
	];

	const tracks = [
		{
			title: 'Midnight Drive',
			artist: 'Neon Atlas',
			monogram: 'MD',
			duration: 198,
			art: 'linear-gradient(140deg, #a5dcf0 0%, #4b7be5 46%, #10182e 100%)',
			bg: ['#153a55', '#0b1220'],
			lines: [
				'City lights are breathing slow',
				'Every echo pulls me close',
				'Turn the volume up tonight',
				'Let the rhythm hold the light',
				'Midnight drive, we own the road'
			]
		},
		{
			title: 'Paper Skies',
			artist: 'Lumen',
			monogram: 'PS',
			duration: 176,
			art: 'linear-gradient(140deg, #ffd1a6 0%, #ff6a88 48%, #2b1636 100%)',
			bg: ['#4a2136', '#140b18'],
			lines: [
				'Paper skies are folding open',
				'Soft as every word we left unsaid',
				'Hold the quiet, let it glow',
				'Floating high above the noise',
				'Paper skies, we drift away'
			]
		},
		{
			title: 'Slow Bloom',
			artist: 'Violet Skies',
			monogram: 'SB',
			duration: 212,
			art: 'linear-gradient(140deg, #c4b5fd 0%, #7c5cff 45%, #17231c 100%)',
			bg: ['#27324b', '#0a1210'],
			lines: [
				'Slow bloom in the morning haze',
				'Colours waking in the glass',
				'Every breath a little brighter',
				'Leave the dark behind the door',
				'Slow bloom, we start again'
			]
		}
	];

	let style = $state('classic');
	let playing = $state(true);
	let trackIndex = $state(0);
	let currentTime = $state(0);
	let liked = $state(false);
	let shuffle = $state(false);
	let repeat = $state(false);

	const current = $derived(tracks[trackIndex]);
	const lookLabel = $derived(theme.glassLook < 0.4 ? 'Clear' : theme.glassLook > 0.6 ? 'Tinted' : 'Default');
	const progressPct = $derived(Math.min(100, (currentTime / current.duration) * 100));
	const activeLine = $derived(Math.floor(currentTime / 4) % current.lines.length);
	const visibleLines = $derived.by(() => {
		const len = current.lines.length;
		return [-1, 0, 1].map((offset) => {
			const idx = (activeLine + offset + len) % len;
			return { text: current.lines[idx], d: offset };
		});
	});

	function formatTime(sec) {
		const s = Math.max(0, Math.floor(sec));
		const m = Math.floor(s / 60);
		const r = s % 60;
		return `${m}:${r < 10 ? '0' : ''}${r}`;
	}

	function nextTrack(auto = false) {
		if (auto && repeat) {
			currentTime = 0;
			return;
		}
		let idx;
		if (shuffle) {
			do {
				idx = Math.floor(Math.random() * tracks.length);
			} while (idx === trackIndex && tracks.length > 1);
		} else {
			idx = (trackIndex + 1) % tracks.length;
		}
		trackIndex = idx;
		currentTime = 0;
	}

	function prevTrack() {
		trackIndex = (trackIndex - 1 + tracks.length) % tracks.length;
		currentTime = 0;
	}

	function selectTrack(i) {
		if (i === trackIndex) {
			playing = !playing;
		} else {
			trackIndex = i;
			currentTime = 0;
			playing = true;
		}
	}

	function seek(e) {
		const rect = e.currentTarget.getBoundingClientRect();
		const pct = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
		currentTime = pct * current.duration;
	}

	$effect(() => {
		if (!playing) return;
		const id = setInterval(() => {
			const dur = tracks[trackIndex].duration;
			if (currentTime + 0.5 >= dur) {
				nextTrack(true);
			} else {
				currentTime = currentTime + 0.5;
			}
		}, 500);
		return () => clearInterval(id);
	});
</script>

<section id="experience" class="relative py-20 md:py-28 scroll-mt-16">
	<div class="container-x">
		<div class="max-w-[640px] mb-10 md:mb-12 reveal">
			<div class="eyebrow mb-4">Make it yours</div>
			<h2 class="section-title">
				A player that <span class="text-gradient">fits your vibe.</span>
			</h2>
			<p class="mt-4 text-[15px] leading-[1.8] text-ink2">
				Three Now Playing styles, AMOLED black, Light and Dark, an accent colour from your wallpaper or your own hex,
				and the app's liquid-glass surfaces. Try it below — the whole page follows, just like the app.
			</p>
		</div>

		<div class="glass rounded-[32px] p-5 sm:p-8 lg:p-10 reveal">
			<div class="grid lg:grid-cols-[1fr_auto] gap-10 lg:gap-14 items-center">
				<!-- Controls (second on mobile, first on desktop) -->
				<div class="order-2 lg:order-1 flex flex-col gap-7">
					<div>
						<div class="font-mono text-[10px] uppercase tracking-[0.18em] text-ink3 mb-3">Appearance</div>
						<div class="inline-flex p-1 rounded-full glass gap-1">
							{#each MODES as m}
								<button
									type="button"
									class="px-4 py-2 rounded-full text-[12px] font-medium transition-all {theme.mode === m.id
										? 'bg-accent text-[#06131c] shadow-[0_6px_18px_-6px_var(--c-accent)]'
										: 'text-ink2 hover:text-ink'}"
									onclick={() => (theme.mode = m.id)}
									title={m.hint}
									aria-pressed={theme.mode === m.id}
								>
									{m.label}
								</button>
							{/each}
						</div>
					</div>

					<div>
						<div class="font-mono text-[10px] uppercase tracking-[0.18em] text-ink3 mb-3">
							Accent colour <span class="text-ink3/70 normal-case tracking-normal">(dynamic Material 3)</span>
						</div>
						<div class="flex items-center gap-3">
							{#each ACCENTS as a}
								<button
									type="button"
									class="w-9 h-9 rounded-full transition-transform hover:scale-110 flex items-center justify-center"
									style="background:{a.color}; box-shadow: {theme.accent === a.id
										? `0 0 0 2px var(--c-bg), 0 0 0 4px ${a.color}, 0 0 22px ${a.color}`
										: 'none'};"
									onclick={() => (theme.accent = a.id)}
									title={a.label}
									aria-label={`${a.label} accent`}
									aria-pressed={theme.accent === a.id}
								>
									{#if theme.accent === a.id}
										<Icon name="check" class="w-4 h-4 text-[#06131c]" stroke={2.4} />
									{/if}
								</button>
							{/each}
							<span class="text-[12px] text-ink3 ml-1">{ACCENTS.find((a) => a.id === theme.accent)?.label}</span>
						</div>
					</div>

					<div>
						<div class="font-mono text-[10px] uppercase tracking-[0.18em] text-ink3 mb-3">Now Playing style</div>
						<div class="grid sm:grid-cols-3 gap-2.5">
							{#each styles as s}
								<button
									type="button"
									class="text-left p-3.5 rounded-2xl border transition-all {style === s.id
										? 'border-accent/60 bg-accent/10 shadow-[0_16px_34px_-22px_var(--c-accent)]'
										: 'border-line bg-panel hover:border-line2'}"
									onclick={() => (style = s.id)}
									aria-pressed={style === s.id}
								>
									<div class="text-[13px] font-semibold">{s.label}</div>
									<div class="text-[11px] text-ink3 mt-0.5 leading-snug">{s.hint}</div>
								</button>
							{/each}
						</div>
					</div>

					<div>
						<div class="flex items-center justify-between gap-4 mb-3">
							<div class="font-mono text-[10px] uppercase tracking-[0.18em] text-ink3">Liquid glass</div>
							<button
								type="button"
								role="switch"
								aria-checked={theme.glassOn}
								aria-label="Enable liquid glass effect"
								class="glass-switch"
								class:on={theme.glassOn}
								onclick={() => (theme.glassOn = !theme.glassOn)}
								title="Liquid glass effect — same switch as the app's Settings"
							>
								<span class="glass-switch-knob"></span>
							</button>
						</div>
						<div class="glass-look rounded-2xl p-3.5" class:disabled={!theme.glassOn}>
							<div class="flex items-center justify-between text-[11px] mb-2">
								<span class="font-medium text-ink2">Glass look</span>
								<span class="text-ink3">{lookLabel}</span>
							</div>
							<input
								type="range"
								min="0"
								max="1"
								step="0.01"
								bind:value={theme.glassLook}
								disabled={!theme.glassOn}
								aria-label="Liquid glass look: Clear to Tinted"
								class="glass-range"
							/>
							<div class="flex justify-between text-[10px] text-ink3 mt-1">
								<span>Clear</span>
								<span>Tinted</span>
							</div>
							<p class="mt-2 text-[11px] leading-snug text-ink3">
								Clear keeps the glass thin and crisp. Tinted deepens the frost, like the slider in the app.
							</p>
						</div>
					</div>

					<ul class="space-y-2.5 text-[13px] text-ink2">
						{#each ['Word-by-word lyrics with a light that follows each word', 'Romanised lyrics for 12 languages, plus AI translation', 'AMOLED, dynamic colour and a custom hex seed'] as item}
							<li class="flex items-start gap-2.5">
								<span class="w-5 h-5 rounded-full bg-accent/15 text-accent flex items-center justify-center shrink-0 mt-0.5">
									<Icon name="check" class="w-3 h-3" stroke={2.4} />
								</span>
								<span>{item}</span>
							</li>
						{/each}
					</ul>
				</div>

				<!-- Interactive phone -->
				<div class="order-1 lg:order-2 flex flex-col items-center">
					<div class="phone" class:expressive={style === 'expressive'} class:apple={style === 'apple'}>
						<div class="phone-screen" style="--art: {current.art}; --glow: {current.bg[0]};">
							<div class="canvas" style="background: linear-gradient(170deg, {current.bg[0]}, {current.bg[1]} 58%, #05070a);"></div>
							{#if style === 'apple'}
								<div class="apple-bg" style="background: {current.art};"></div>
							{/if}
							<div class="scrim"></div>
							<div class="canvas-blob"></div>

							<div class="phone-ui">
								<!-- status bar -->
								<div class="flex justify-between items-center text-[10px] font-medium text-white/85">
									<span>9:41</span>
									<span class="flex items-center gap-1.5" aria-hidden="true">
										<span class="flex items-end gap-[2px] h-2.5">
											<span class="w-[2px] h-1 bg-white/80 rounded-sm"></span>
											<span class="w-[2px] h-1.5 bg-white/80 rounded-sm"></span>
											<span class="w-[2px] h-2 bg-white/80 rounded-sm"></span>
											<span class="w-[2px] h-2.5 bg-white/80 rounded-sm"></span>
										</span>
										<span class="w-4 h-2 rounded-[3px] border border-white/70 relative ml-0.5">
											<span class="absolute inset-[1.5px] right-1 bg-white/85 rounded-[1px]"></span>
										</span>
									</span>
								</div>

								<!-- top bar -->
								<div class="mt-3 flex items-center justify-between">
									<button type="button" class="phone-ic" aria-label="Collapse player">
										<Icon name="chevronDown" class="w-4 h-4" />
									</button>
									<div class="text-center leading-tight">
										<div class="text-[7.5px] uppercase tracking-[0.2em] text-white/55">Playing from</div>
										<div class="text-[10.5px] font-medium text-white/90">Echo Pulse Mix</div>
									</div>
									<button type="button" class="phone-ic" aria-label="More options">
										<Icon name="dots" class="w-4 h-4" />
									</button>
								</div>

								<!-- artwork -->
								{#if style !== 'apple'}
									<div class="flex-1 flex items-center justify-center min-h-0 py-3">
										<div class="art" style="background: {current.art};">
											<span class="art-sheen"></span>
											<span class="art-mono">{current.monogram}</span>
										</div>
									</div>
								{:else}
									<div class="flex-1 min-h-0"></div>
								{/if}

								<!-- live lyrics -->
								<div class="lyrics" aria-live="off">
									{#each visibleLines as line}
										<p class="lyric" class:active={line.d === 0}>{line.text}</p>
									{/each}
								</div>

								<!-- meta -->
								<div class="mt-3">
									<div class="flex items-center justify-between gap-3 mb-2">
										<div class="min-w-0">
											<div class="text-[15px] font-semibold truncate leading-tight">{current.title}</div>
											<div class="text-[11px] text-white/60 truncate">{current.artist}</div>
										</div>
										<button
											type="button"
											class="phone-ic"
											onclick={() => (liked = !liked)}
											aria-label="Like song"
											aria-pressed={liked}
										>
											<Icon
												name="heart"
												class="w-4 h-4 transition-colors {liked ? 'text-[#ff4081] fill-[#ff4081]' : ''}"
											/>
										</button>
									</div>

									<!-- progress -->
									<div class="flex items-center gap-2">
										<span class="text-[9px] font-mono text-white/55 w-7">{formatTime(currentTime)}</span>
										<button type="button" class="progress" onclick={seek} aria-label="Seek in demo track">
											<span class="progress-fill" style="width: {progressPct}%"></span>
											<span class="progress-thumb" style="left: {progressPct}%"></span>
										</button>
										<span class="text-[9px] font-mono text-white/55 w-7 text-right">{formatTime(current.duration)}</span>
									</div>

									<!-- controls -->
									<div class="controls mt-2.5">
										<button
											type="button"
											class="ctrl"
											class:on={shuffle}
											onclick={() => (shuffle = !shuffle)}
											aria-label="Shuffle"
											aria-pressed={shuffle}
										>
											<Icon name="shuffle" class="w-4 h-4" />
										</button>
										<button type="button" class="ctrl" onclick={prevTrack} aria-label="Previous track">
											<Icon name="prev" class="w-4.5 h-4.5" />
										</button>
										<button
											type="button"
											class="play"
											onclick={() => (playing = !playing)}
											aria-label={playing ? 'Pause' : 'Play'}
										>
											<Icon name={playing ? 'pause' : 'play'} class="w-5 h-5" stroke={2.2} />
										</button>
										<button type="button" class="ctrl" onclick={() => nextTrack()} aria-label="Next track">
											<Icon name="next" class="w-4.5 h-4.5" />
										</button>
										<button
											type="button"
											class="ctrl"
											class:on={repeat}
											onclick={() => (repeat = !repeat)}
											aria-label="Repeat"
											aria-pressed={repeat}
										>
											<Icon name="repeat" class="w-4 h-4" />
										</button>
									</div>

									<div class="mt-3 flex items-center justify-between text-white/50">
										<Icon name="lyrics" class="w-3.5 h-3.5 text-[var(--c-accent)]" />
										<span class="flex items-center gap-4">
											<Icon name="cast" class="w-3.5 h-3.5" />
											<Icon name="queue" class="w-3.5 h-3.5" />
										</span>
									</div>
								</div>
							</div>
						</div>
					</div>

					<!-- demo track chips -->
					<div class="mt-5 flex flex-wrap justify-center gap-2">
						{#each tracks as t, i}
							<button
								type="button"
								class="px-3 py-1.5 rounded-full text-[11px] font-medium border transition-all {i === trackIndex
									? 'border-accent/55 bg-accent/15 text-accent'
									: 'border-line text-ink3 hover:text-ink hover:border-line2'}"
								onclick={() => selectTrack(i)}
							>
								{t.title}
							</button>
						{/each}
					</div>
					<p class="mt-3 text-[10.5px] text-ink3 text-center">Interactive demo · sample tracks, no audio</p>
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	.glass-switch {
		width: 46px;
		height: 26px;
		border-radius: 999px;
		padding: 3px;
		display: flex;
		align-items: center;
		background: var(--c-panel);
		border: 1px solid var(--c-line2);
		transition: background 0.25s ease, border-color 0.25s ease;
		cursor: pointer;
	}
	.glass-switch-knob {
		width: 18px;
		height: 18px;
		border-radius: 999px;
		background: var(--c-ink3);
		transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.25s ease;
		box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35);
	}
	.glass-switch.on {
		background: color-mix(in srgb, var(--c-accent) 78%, transparent);
		border-color: color-mix(in srgb, var(--c-accent) 60%, transparent);
	}
	.glass-switch.on .glass-switch-knob {
		transform: translateX(20px);
		background: #06131c;
	}
	.glass-look {
		border: 1px solid var(--c-line);
		background: color-mix(in srgb, var(--c-panel) 65%, transparent);
		transition: opacity 0.25s ease;
	}
	.glass-look.disabled {
		opacity: 0.45;
	}
	.glass-range {
		-webkit-appearance: none;
		appearance: none;
		width: 100%;
		height: 18px;
		background: transparent;
		cursor: pointer;
	}
	.glass-range:disabled {
		cursor: not-allowed;
	}
	.glass-range::-webkit-slider-runnable-track {
		height: 5px;
		border-radius: 999px;
		background: linear-gradient(90deg, color-mix(in srgb, var(--c-accent) 85%, transparent), color-mix(in srgb, var(--c-accent-2) 75%, transparent));
		border: 1px solid var(--c-line);
	}
	.glass-range::-webkit-slider-thumb {
		-webkit-appearance: none;
		appearance: none;
		width: 18px;
		height: 18px;
		margin-top: -8px;
		border-radius: 999px;
		background: #fff;
		border: 2px solid color-mix(in srgb, var(--c-accent) 70%, #fff);
		box-shadow: 0 4px 12px -4px rgba(0, 0, 0, 0.45);
	}
	.glass-range::-moz-range-track {
		height: 5px;
		border-radius: 999px;
		background: linear-gradient(90deg, color-mix(in srgb, var(--c-accent) 85%, transparent), color-mix(in srgb, var(--c-accent-2) 75%, transparent));
		border: 1px solid var(--c-line);
	}
	.glass-range::-moz-range-thumb {
		width: 16px;
		height: 16px;
		border-radius: 999px;
		background: #fff;
		border: 2px solid color-mix(in srgb, var(--c-accent) 70%, #fff);
		box-shadow: 0 4px 12px -4px rgba(0, 0, 0, 0.45);
	}

	.phone {
		width: 292px;
		aspect-ratio: 9 / 19.3;
		border-radius: 46px;
		padding: 7px;
		background: linear-gradient(160deg, #262c36, #0d1015 40%, #1c222c);
		box-shadow:
			0 40px 80px -30px rgba(0, 0, 0, 0.75),
			0 0 0 1px rgba(255, 255, 255, 0.08),
			0 0 70px -24px var(--c-accent);
	}
	@media (max-width: 380px) {
		.phone { width: 268px; }
	}

	.phone-screen {
		position: relative;
		width: 100%;
		height: 100%;
		border-radius: 39px;
		overflow: hidden;
		background: #05070a;
		isolation: isolate;
	}

	.canvas {
		position: absolute;
		inset: 0;
		transition: background 0.6s ease;
	}

	.apple-bg {
		position: absolute;
		inset: -8%;
		filter: blur(26px) saturate(130%);
		opacity: 0.75;
		transition: background 0.6s ease;
	}

	.scrim {
		position: absolute;
		inset: 0;
		background: linear-gradient(to bottom, rgba(0, 0, 0, 0.22) 0%, rgba(0, 0, 0, 0.08) 38%, rgba(0, 0, 0, 0.86) 100%);
	}

	.canvas-blob {
		position: absolute;
		width: 220px;
		height: 220px;
		border-radius: 999px;
		top: -60px;
		right: -70px;
		background: color-mix(in srgb, var(--c-accent) 45%, transparent);
		filter: blur(70px);
		opacity: 0.55;
		animation: pulse-blob 9s ease-in-out infinite alternate;
		pointer-events: none;
	}

	@keyframes pulse-blob {
		from { transform: translate3d(0, 0, 0) scale(1); opacity: 0.4; }
		to { transform: translate3d(-26px, 34px, 0) scale(1.18); opacity: 0.62; }
	}

	.phone-ui {
		position: relative;
		z-index: 2;
		height: 100%;
		display: flex;
		flex-direction: column;
		padding: 14px 18px 16px;
		color: white;
	}

	.phone-ic {
		width: 30px;
		height: 30px;
		border-radius: 999px;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		background: rgba(255, 255, 255, 0.1);
		border: 1px solid rgba(255, 255, 255, 0.08);
		color: rgba(255, 255, 255, 0.85);
		backdrop-filter: blur(8px);
		cursor: pointer;
		transition: background 0.2s ease;
		flex-shrink: 0;
	}
	.phone-ic:hover { background: rgba(255, 255, 255, 0.18); }

	.art {
		width: 60%;
		aspect-ratio: 1;
		border-radius: 22px;
		position: relative;
		overflow: hidden;
		display: flex;
		align-items: center;
		justify-content: center;
		box-shadow: 0 22px 40px -16px rgba(0, 0, 0, 0.7);
		transition: width 0.45s cubic-bezier(0.16, 1, 0.3, 1), border-radius 0.45s cubic-bezier(0.16, 1, 0.3, 1), aspect-ratio 0.45s ease;
	}
	.art-sheen {
		position: absolute;
		inset: 0;
		background: linear-gradient(135deg, rgba(255, 255, 255, 0.35), transparent 45%, rgba(0, 0, 0, 0.28));
	}
	.art-mono {
		position: relative;
		font-size: 44px;
		font-weight: 600;
		letter-spacing: -0.04em;
		color: rgba(255, 255, 255, 0.85);
		text-shadow: 0 6px 24px rgba(0, 0, 0, 0.35);
	}

	.lyrics {
		display: flex;
		flex-direction: column;
		gap: 3px;
		text-align: center;
		align-items: center;
		min-height: 58px;
		justify-content: center;
	}
	.lyric {
		font-size: 11.5px;
		line-height: 1.35;
		color: rgba(255, 255, 255, 0.42);
		transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
		transform: scale(0.96);
	}
	.lyric.active {
		font-size: 13.5px;
		font-weight: 600;
		color: #fff;
		transform: scale(1);
		text-shadow: 0 0 22px color-mix(in srgb, var(--c-accent) 75%, transparent);
	}

	.progress {
		position: relative;
		flex: 1;
		height: 12px;
		display: flex;
		align-items: center;
		cursor: pointer;
		background: transparent;
		border: none;
		padding: 0;
	}
	.progress::before {
		content: '';
		position: absolute;
		inset-inline: 0;
		height: 3px;
		border-radius: 999px;
		background: rgba(255, 255, 255, 0.22);
	}
	.progress-fill {
		position: absolute;
		inset-inline-start: 0;
		height: 3px;
		border-radius: 999px;
		background: var(--c-accent);
	}
	.progress-thumb {
		position: absolute;
		width: 9px;
		height: 9px;
		border-radius: 999px;
		background: #fff;
		transform: translateX(-50%);
		box-shadow: 0 0 10px color-mix(in srgb, var(--c-accent) 80%, transparent);
	}

	.controls {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding-inline: 4px;
	}
	.ctrl {
		width: 32px;
		height: 32px;
		border-radius: 999px;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		color: rgba(255, 255, 255, 0.68);
		background: transparent;
		border: none;
		cursor: pointer;
		transition: all 0.2s ease;
	}
	.ctrl:hover { color: #fff; background: rgba(255, 255, 255, 0.08); }
	.ctrl.on { color: var(--c-accent); }
	.play {
		width: 46px;
		height: 46px;
		border-radius: 999px;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		background: #fff;
		color: #0b0f14;
		border: none;
		cursor: pointer;
		box-shadow: 0 12px 24px -10px rgba(0, 0, 0, 0.6);
		transition: transform 0.2s ease, background 0.3s ease, color 0.3s ease, border-radius 0.4s ease, width 0.4s ease, height 0.4s ease;
	}
	.play:hover { transform: scale(1.06); }

	/* Expressive style: Material 3 shapes and tonal pills */
	.expressive .art {
		width: 78%;
		aspect-ratio: 1.32;
		border-radius: 36px;
	}
	.expressive .play {
		width: 64px;
		height: 42px;
		border-radius: 999px;
		background: var(--c-accent);
		color: #06131c;
	}
	.expressive .ctrl {
		width: 36px;
		height: 36px;
		background: rgba(255, 255, 255, 0.1);
	}
	.expressive .lyric.active {
		font-size: 15px;
		color: color-mix(in srgb, var(--c-accent) 72%, white);
	}

	/* Apple Music style: full-bleed canvas and large lyrics */
	.apple .lyrics {
		align-items: flex-start;
		text-align: left;
		min-height: 88px;
		gap: 4px;
	}
	.apple .lyric {
		font-size: 19px;
		font-weight: 600;
		letter-spacing: -0.02em;
		line-height: 1.18;
		transform-origin: left center;
		text-align: left;
	}
	.apple .lyric.active {
		font-size: 22px;
		color: var(--c-accent);
		transform: scale(1);
		text-shadow: none;
	}
	.apple .lyric:not(.active) {
		opacity: 0.55;
	}
	.apple .play {
		background: var(--c-accent);
		color: #06131c;
	}
</style>
