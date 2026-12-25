import { browser } from '$app/environment';
import { fetchUpdateConfig, fetchAllReleases, fetchRepoData } from './utils/github';

export const REPO = 'punisher-303/Echo-Pulse';
const RELEASES = `https://github.com/${REPO}/releases`;
const LATEST = `${RELEASES}/latest`;
const CACHE_KEY = 'ep_site_data_v2';

function detectPlatform() {
	if (!browser) return 'any';
	const p = (navigator.userAgentData?.platform || navigator.platform || navigator.userAgent || '').toLowerCase();
	if (/android/.test(p)) return 'android';
	if (/win/.test(p)) return 'windows';
	if (/mac|iphone|ipad|ipod/.test(p)) return 'mac';
	if (/linux|x11|cros/.test(p)) return 'linux';
	return 'any';
}

export const downloads = $state({
	ready: false,
	platform: 'any',
	version: 'v4.9.1',
	androidStore: 'https://play.google.com/store/apps/details?id=com.echo.pulse',
	androidApk: LATEST,
	windows: 'https://apps.microsoft.com/detail/9PKMBJ2B8WGJ',
	mac: LATEST,
	linux: LATEST,
	releases: RELEASES,
	source: `https://github.com/${REPO}`,
	stars: null,
	totalDownloads: null,
	release: null
});

export function primaryDownload() {
	switch (downloads.platform) {
		case 'android':
			return { label: 'Download for Android', url: downloads.androidStore };
		case 'windows':
			return { label: 'Download for Windows', url: downloads.windows };
		case 'mac':
			return { label: 'Download for macOS', url: downloads.mac };
		case 'linux':
			return { label: 'Download for Linux', url: downloads.linux };
		default:
			return { label: 'Download Echo Pulse', url: downloads.androidStore };
	}
}

let started = false;

export async function initDownloads() {
	if (started || !browser) return;
	started = true;
	downloads.platform = detectPlatform();

	// Instant paint from cache
	try {
		const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
		if (cached) Object.assign(downloads, cached);
	} catch {
		/* ignore */
	}

	const [cfgResult, releasesResult, repoResult] = await Promise.allSettled([
		fetchUpdateConfig(),
		fetchAllReleases(REPO),
		fetchRepoData(REPO)
	]);

	const cfg = cfgResult.status === 'fulfilled' ? cfgResult.value : null;
	if (cfg) {
		if (cfg.download_url_android) downloads.androidStore = cfg.download_url_android;
		if (cfg.download_url_windows) downloads.windows = cfg.download_url_windows;
		if (cfg.download_url_mac) downloads.mac = cfg.download_url_mac;
		if (cfg.download_url_linux) downloads.linux = cfg.download_url_linux;
		if (cfg.direct_download_url_android) downloads.androidApk = cfg.direct_download_url_android;
	}

	const releases = releasesResult.status === 'fulfilled' ? releasesResult.value : [];
	if (Array.isArray(releases) && releases.length) {
		const latest = releases[0];
		downloads.version = latest.tag_name || downloads.version;
		downloads.release = {
			tag: latest.tag_name,
			name: latest.name || latest.tag_name,
			body: latest.body || '',
			published_at: latest.published_at,
			html_url: latest.html_url || LATEST
		};
		const apk = (latest.assets || []).find((a) => /\.apk$/i.test(a.name));
		if (apk) downloads.androidApk = apk.browser_download_url;
		const total = releases.reduce(
			(sum, r) => sum + (r.assets || []).reduce((s, a) => s + (a.download_count || 0), 0),
			0
		);
		if (total > 0) downloads.totalDownloads = total;
	}

	const repo = repoResult.status === 'fulfilled' ? repoResult.value : null;
	if (repo && typeof repo.stargazers_count === 'number') downloads.stars = repo.stargazers_count;

	downloads.ready = true;

	try {
		localStorage.setItem(
			CACHE_KEY,
			JSON.stringify({
				version: downloads.version,
				androidStore: downloads.androidStore,
				androidApk: downloads.androidApk,
				windows: downloads.windows,
				mac: downloads.mac,
				linux: downloads.linux,
				stars: downloads.stars,
				totalDownloads: downloads.totalDownloads,
				release: downloads.release
			})
		);
	} catch {
		/* ignore */
	}
}
