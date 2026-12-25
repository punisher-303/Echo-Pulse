import { browser } from '$app/environment';

export const MODES = [
	{ id: 'amoled', label: 'AMOLED', hint: 'True black, saves battery on OLED' },
	{ id: 'dark', label: 'Dark', hint: 'Soft charcoal surfaces' },
	{ id: 'light', label: 'Light', hint: 'Bright and clean' }
];

export const ACCENTS = [
	{ id: 'sky', label: 'Sky', color: '#8ecae6' },
	{ id: 'coral', label: 'Coral', color: '#ff5c72' },
	{ id: 'mint', label: 'Mint', color: '#5fd6ad' },
	{ id: 'violet', label: 'Violet', color: '#b49bff' },
	{ id: 'amber', label: 'Amber', color: '#ffc266' }
];

function read(key, fallback) {
	if (!browser) return fallback;
	try {
		return localStorage.getItem(key) || fallback;
	} catch {
		return fallback;
	}
}

export const theme = $state({
	mode: read('ep-mode', 'dark'),
	accent: read('ep-accent', 'sky')
});

export function cycleMode() {
	const i = MODES.findIndex((m) => m.id === theme.mode);
	theme.mode = MODES[(i + 1) % MODES.length].id;
}
