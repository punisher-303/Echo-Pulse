// Small in-memory caches so each request happens once per page load
const repoDataCache = {};
const latestReleaseCache = {};
const allReleasesCache = {};
let updateConfigCache = null;

const RAW_BASE = 'https://raw.githubusercontent.com/punisher-303/Echo-Pulse/refs/heads/main';

export function fetchUpdateConfig() {
	if (!updateConfigCache) {
		updateConfigCache = (async () => {
			try {
				const res = await fetch(`${RAW_BASE}/update.json`, { cache: 'no-store' });
				if (!res.ok) throw new Error('Failed to fetch update config');
				return await res.json();
			} catch (error) {
				console.warn('update.json unavailable:', error);
				updateConfigCache = null;
				return null;
			}
		})();
	}
	return updateConfigCache;
}

export function fetchRepoData(repo) {
	if (!repoDataCache[repo]) {
		repoDataCache[repo] = (async () => {
			try {
				const res = await fetch(`https://api.github.com/repos/${repo}`);
				if (!res.ok) throw new Error('Failed to fetch repo data');
				return await res.json();
			} catch (error) {
				console.warn('Repo data unavailable:', error);
				delete repoDataCache[repo];
				return null;
			}
		})();
	}
	return repoDataCache[repo];
}

export function fetchLatestRelease(repo) {
	if (!latestReleaseCache[repo]) {
		latestReleaseCache[repo] = (async () => {
			try {
				const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`);
				if (!res.ok) throw new Error('Failed to fetch release');
				return await res.json();
			} catch (error) {
				console.warn('Latest release unavailable:', error);
				delete latestReleaseCache[repo];
				return null;
			}
		})();
	}
	return latestReleaseCache[repo];
}

export function fetchAllReleases(repo) {
	if (!allReleasesCache[repo]) {
		allReleasesCache[repo] = (async () => {
			try {
				const res = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=100`);
				if (!res.ok) throw new Error('Failed to fetch releases');
				return await res.json();
			} catch (error) {
				console.warn('Releases unavailable:', error);
				delete allReleasesCache[repo];
				return [];
			}
		})();
	}
	return allReleasesCache[repo];
}

export function formatCount(num) {
	if (num == null) return '—';
	if (num >= 1000000) return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
	if (num >= 1000) return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
	return num.toString();
}
