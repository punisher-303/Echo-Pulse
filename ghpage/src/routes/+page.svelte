<script>
	import { onMount } from 'svelte';
	import Navbar from '$lib/components/Navbar.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import MetricsBar from '$lib/components/MetricsBar.svelte';
	import ThemeStudio from '$lib/components/ThemeStudio.svelte';
	import FeaturesBento from '$lib/components/FeaturesBento.svelte';
	import DesktopShowcase from '$lib/components/DesktopShowcase.svelte';
	import Gallery from '$lib/components/Gallery.svelte';
	import ReleaseNotes from '$lib/components/ReleaseNotes.svelte';
	import DownloadSection from '$lib/components/DownloadSection.svelte';
	import Faq from '$lib/components/Faq.svelte';
	import Footer from '$lib/components/Footer.svelte';

	onMount(() => {
		let cancelled = false;

		(async () => {
			try {
				const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
					import('gsap'),
					import('gsap/ScrollTrigger')
				]);
				gsap.registerPlugin(ScrollTrigger);
				if (cancelled) return;
				const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
				const els = document.querySelectorAll('.reveal');
				els.forEach((el) => {
					if (reduce) {
						el.style.opacity = '1';
						el.style.transform = 'none';
						return;
					}
					gsap.fromTo(
						el,
						{ opacity: 0, y: 26 },
						{
							opacity: 1,
							y: 0,
							duration: 0.8,
							ease: 'power2.out',
							scrollTrigger: {
								trigger: el,
								start: 'top 88%',
								toggleActions: 'play none none none',
								once: true
							}
						}
					);
				});
			} catch (error) {
				console.warn('Reveal animation skipped:', error);
				document.querySelectorAll('.reveal').forEach((el) => {
					el.style.opacity = '1';
					el.style.transform = 'none';
				});
			}
		})();

		return () => {
			cancelled = true;
		};
	});
</script>

<svelte:head>
	<title>Echo Pulse — Free, open-source music for Android &amp; Desktop</title>
	<meta
		name="description"
		content="Echo Pulse is a free, open-source YouTube Music client for Android, Windows, macOS and Linux. Ad-free streaming, synced lyrics, Spotify Canvas, equalizer, Listen Together and more."
	/>
	<meta property="og:title" content="Echo Pulse — Free, open-source music for Android & Desktop" />
	<meta
		property="og:description"
		content="Ad-free YouTube Music streaming, word-by-word lyrics, Canvas, equalizer, Listen Together and a beautiful desktop app. Free and open source."
	/>
</svelte:head>

<div class="relative min-h-screen overflow-x-clip">
	<!-- Ambient background -->
	<div class="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
		<div class="absolute inset-0 bg-grid"></div>
		<div class="aurora aurora-a"></div>
		<div class="aurora aurora-b"></div>
		<div class="aurora aurora-c"></div>
	</div>

	<Navbar />

	<main>
		<Hero />
		<MetricsBar />
		<ThemeStudio />
		<FeaturesBento />
		<DesktopShowcase />
		<Gallery />
		<ReleaseNotes />
		<DownloadSection />
		<Faq />
	</main>

	<Footer />
</div>
