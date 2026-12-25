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

export const GLASS_DEFAULT_LOOK = 0.5;

function read(key, fallback) {
	if (!browser) return fallback;
	try {
		return localStorage.getItem(key) || fallback;
	} catch {
		return fallback;
	}
}

function readLook(key, fallback) {
	const v = parseFloat(read(key, ''));
	return Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : fallback;
}

export const theme = $state({
	mode: read('ep-mode', 'dark'),
	accent: read('ep-accent', 'sky'),
	glassOn: read('ep-glass', 'on') !== 'off',
	glassLook: readLook('ep-glass-look', GLASS_DEFAULT_LOOK)
});

export function cycleMode() {
	const i = MODES.findIndex((m) => m.id === theme.mode);
	theme.mode = MODES[(i + 1) % MODES.length].id;
}

/**
 * Same glass maths as the app's LiquidGlassLook and drawInteractiveGlass:
 * 0 = Clear (blur ×0.25, veil ×0.3), 0.5 = Default (blur 14px, dark veil 0.30),
 * 1 = Tinted (blur ×4, dark turns to milky grey #666 at 0.30, light turns white at 0.85).
 */
export function glassVars(mode, look) {
	const l = Math.min(1, Math.max(0, Number(look)));
	const clear = Math.max(0, (GLASS_DEFAULT_LOOK - l) / GLASS_DEFAULT_LOOK);
	const frost = Math.max(0, (l - GLASS_DEFAULT_LOOK) / (1 - GLASS_DEFAULT_LOOK));
	const light = mode === 'light';
	const blur = Math.min(48, 14 * (1 - 0.75 * clear) * (1 + 3 * frost));
	const clearMul = 1 - 0.7 * clear;

	const veil = (base) => {
		const a1 = base * clearMul;
		if (light) {
			const alpha = a1 + (Math.max(base, 0.85) - a1) * frost;
			return `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
		}
		const aBlack = a1 * (1 - frost);
		const aGrey = 0.3 * frost;
		const a = aBlack + aGrey - aBlack * aGrey;
		if (a <= 0.001) return 'rgba(0, 0, 0, 0)';
		const c = Math.round((102 * aGrey) / a);
		return `rgba(${c}, ${c}, ${c}, ${a.toFixed(3)})`;
	};

	return {
		'--g-blur': `${blur.toFixed(1)}px`,
		'--g-veil': veil(light ? 0.55 : 0.3),
		'--g-veil-strong': veil(light ? 0.72 : 0.44),
		'--g-rim': light
			? `rgba(255, 255, 255, ${(0.9 - 0.15 * clear).toFixed(2)})`
			: `rgba(255, 255, 255, ${(0.42 - 0.14 * clear + 0.08 * frost).toFixed(2)})`,
		'--g-sheen': light
			? `rgba(255, 255, 255, ${(0.5 - 0.2 * clear).toFixed(2)})`
			: `rgba(255, 255, 255, ${(0.12 - 0.06 * clear + 0.08 * frost).toFixed(2)})`,
		'--g-shadow': light
			? '0 18px 40px -24px rgba(18, 42, 64, 0.25)'
			: '0 20px 46px -24px rgba(0, 0, 0, 0.6)',
		'--g-bright': light ? '1.02' : '1.05',
		'--g-off-bg': light ? 'rgba(255, 255, 255, 0.88)' : 'rgba(28, 33, 42, 0.84)'
	};
}
