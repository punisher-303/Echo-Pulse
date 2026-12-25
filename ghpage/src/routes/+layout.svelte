<script>
	import '../app.css';
	import { browser } from '$app/environment';
	import { onMount } from 'svelte';
	import { base } from '$app/paths';
	import { theme, glassVars } from '$lib/theme.svelte.js';
	import { initDownloads } from '$lib/downloads.svelte.js';

	let { children } = $props();

	$effect(() => {
		if (!browser) return;
		const root = document.documentElement;
		root.dataset.mode = theme.mode;
		root.dataset.accent = theme.accent;
		root.dataset.glass = theme.glassOn ? 'on' : 'off';
		for (const [name, value] of Object.entries(glassVars(theme.mode, theme.glassLook))) {
			root.style.setProperty(name, value);
		}
		try {
			localStorage.setItem('ep-mode', theme.mode);
			localStorage.setItem('ep-accent', theme.accent);
			localStorage.setItem('ep-glass', theme.glassOn ? 'on' : 'off');
			localStorage.setItem('ep-glass-look', String(theme.glassLook));
		} catch {
			/* ignore */
		}
	});

	onMount(() => {
		initDownloads();

		// Liquid-glass press feedback: scale up a touch and put a soft radial glow
		// under the pointer, then spring back. Same behaviour as the app's glass surface.
		let pressedEl = null;
		const onPointerDown = (e) => {
			if (e.button > 0) return;
			const el = e.target instanceof Element ? e.target.closest('.glass, .glass-strong, .btn, .icon-btn, .spotlight') : null;
			if (!el || el.disabled) return;
			const r = el.getBoundingClientRect();
			el.style.setProperty('--gx', `${(e.clientX - r.left).toFixed(1)}px`);
			el.style.setProperty('--gy', `${(e.clientY - r.top).toFixed(1)}px`);
			el.classList.add('is-pressing');
			pressedEl = el;
		};
		const releasePress = () => {
			if (!pressedEl) return;
			pressedEl.classList.remove('is-pressing');
			pressedEl = null;
		};
		window.addEventListener('pointerdown', onPointerDown, { passive: true });
		window.addEventListener('pointerup', releasePress, { passive: true });
		window.addEventListener('pointercancel', releasePress, { passive: true });
		window.addEventListener('blur', releasePress);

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
			window.removeEventListener('pointerdown', onPointerDown);
			window.removeEventListener('pointerup', releasePress);
			window.removeEventListener('pointercancel', releasePress);
			window.removeEventListener('blur', releasePress);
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
