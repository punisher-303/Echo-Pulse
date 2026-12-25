<script>
	import { ICONS } from './icons.js';

	let { name, class: cls = 'w-5 h-5', stroke = 1.8 } = $props();
</script>

{#if name === 'github'}
	<svg class={cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
		<path d={ICONS.github} />
	</svg>
{:else}
	<svg
		class={cls}
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width={stroke}
		stroke-linecap="round"
		stroke-linejoin="round"
		aria-hidden="true"
	>
		{@html ICONS[name] ?? ''}
	</svg>
{/if}
