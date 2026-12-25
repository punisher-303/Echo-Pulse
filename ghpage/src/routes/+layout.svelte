<script>
	import '../app.css';
	import { browser } from '$app/environment';
	import { onMount } from 'svelte';
	import { base } from '$app/paths';
	import { theme } from '$lib/theme.svelte.js';
	import { initDownloads } from '$lib/downloads.svelte.js';

	let { children } = $props();

	$effect(() => {
		if (!browser) return;
		const root = document.documentElement;
		root.dataset.mode = theme.mode;
		root.dataset.accent = theme.accent;
		try {
			localStorage.setItem('ep-mode', theme.mode);
			localStorage.setItem('ep-accent', theme.accent);
		} catch {
			/* ignore */
		}
	});

	onMount(() => {
		initDownloads();

		let gsapRef = null;
		let tickerFn = null;
		let lenisRef = null;

		(async () => {
			try {
				const [{ default: gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
					import('gsap'),
					import('gsap/ScrollTrigger'),
					import('lenis')
				]);
				gsap.registerPlugin(ScrollTrigger);
				gsapRef = gsap;
				const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
				if (!reduce) {
					const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
					lenisRef = lenis;
					lenis.on('scroll', ScrollTrigger.update);
					tickerFn = (time) => lenis.raf(time * 1000);
					gsap.ticker.add(tickerFn);
					gsap.ticker.lagSmoothing(0);
				}
			} catch (error) {
				console.warn('Smooth scroll setup skipped:', error);
			}
		})();

		return () => {
			if (gsapRef && tickerFn) gsapRef.ticker.remove(tickerFn);
			if (lenisRef) lenisRef.destroy();
		};
	});
</script>

<svelte:head>
	<link rel="icon" type="image/png" href={`${base}/assets/icon.png`} />
	<link rel="apple-touch-icon" href={`${base}/assets/icon.png`} />
	<link rel="canonical" href="https://punisher-303.github.io/Echo-Pulse/" />
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://punisher-303.github.io/Echo-Pulse/" />
	<meta property="og:image" content="https://punisher-303.github.io/Echo-Pulse/assets/icon.png" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

{@render children?.()}
