import { useEffect, useState, useMemo, useCallback } from 'react';
import {
  Github,
  Star,
  GitFork,
  BookMarked,
  Activity,
  ExternalLink,
  Search,
  AlertCircle,
  RefreshCw,
  Calendar,
  Clock,
} from 'lucide-react';
import { profile } from '../config/profile';
import SectionHeader from './SectionHeader';

const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes

const LEVEL_COLORS = [
  'bg-[#170b0e] border-[#281017]',
  'bg-[#4a131f] border-[#661b2c]',
  'bg-[#7b1a2d] border-[#962238]',
  'bg-[#b82940] border-[#d13b53]',
  'bg-[#e6c687] border-[#f0d8a8]',
];

const LANG_COLORS = {
  C: '#b82940',
  Python: '#e6c687',
  JavaScript: '#f0d8a8',
  HTML: '#c9564b',
  CSS: '#9c4c72',
  TypeScript: '#c9788b',
  SQL: '#d49a6a',
  Java: '#a64d56',
  'C++': '#d96b82',
};

function formatDate(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return '';
  }
}

function readCache(username) {
  try {
    const raw = sessionStorage.getItem(`gh_cache_${username.toLowerCase()}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.timestamp || Date.now() - parsed.timestamp > CACHE_TTL_MS) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(username, payload) {
  try {
    sessionStorage.setItem(
      `gh_cache_${username.toLowerCase()}`,
      JSON.stringify({ ...payload, timestamp: Date.now() })
    );
  } catch {
    // Ignore storage quota errors cleanly
  }
}

function GitHubSkeleton() {
  return (
    <div className="space-y-6 animate-pulse" aria-label="Loading GitHub activity">
      <div className="card-surface rounded-2xl overflow-hidden">
        <div className="p-6 sm:p-7 flex items-center justify-between gap-4 border-b border-[#281017]">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-[#241016]" />
            <div className="space-y-2">
              <div className="h-5 w-44 rounded bg-[#241016]" />
              <div className="h-3.5 w-64 rounded bg-[#1b0c11]" />
            </div>
          </div>
          <div className="h-9 w-28 rounded-xl bg-[#241016]" />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-[#281017]">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="p-5 sm:p-6 space-y-2.5">
              <div className="h-3 w-24 rounded bg-[#1b0c11]" />
              <div className="h-7 w-14 rounded bg-[#241016]" />
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.45fr_0.55fr] gap-6">
        <div className="card-surface rounded-2xl p-6 space-y-4">
          <div className="h-4 w-40 rounded bg-[#241016]" />
          <div className="h-24 w-full rounded-xl bg-[#160a0e]" />
        </div>
        <div className="card-surface rounded-2xl p-6 space-y-4">
          <div className="h-4 w-32 rounded bg-[#241016]" />
          <div className="h-2.5 w-full rounded-full bg-[#241016]" />
          <div className="space-y-2">
            <div className="h-3 w-3/4 rounded bg-[#1b0c11]" />
            <div className="h-3 w-2/3 rounded bg-[#1b0c11]" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {[0, 1, 2].map((i) => (
          <div key={i} className="card-surface rounded-2xl p-5 space-y-4">
            <div className="h-4 w-36 rounded bg-[#241016]" />
            <div className="h-8 w-full rounded bg-[#1b0c11]" />
            <div className="h-3 w-24 rounded bg-[#1b0c11]" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function GitHubSection() {
  const configuredUser = (profile.githubUsername || '').trim();
  const [activeUsername, setActiveUsername] = useState(configuredUser);
  const [inputUsername, setInputUsername] = useState(configuredUser);
  const [refreshNonce, setRefreshNonce] = useState(0);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [userData, setUserData] = useState(null);
  const [repos, setRepos] = useState([]);
  const [contributions, setContributions] = useState(null);
  const [recentEvents, setRecentEvents] = useState([]);
  const [lastSyncedAt, setLastSyncedAt] = useState(null);
  const [fromCache, setFromCache] = useState(false);

  const loadGitHub = useCallback(async (clean, forceRefresh, signal) => {
    if (!clean) {
      setUserData(null);
      setRepos([]);
      setContributions(null);
      setRecentEvents([]);
      setError('');
      setLastSyncedAt(null);
      return;
    }

    if (!forceRefresh) {
      const cached = readCache(clean);
      if (cached) {
        setUserData(cached.userData);
        setRepos(cached.repos || []);
        setContributions(cached.contributions || null);
        setRecentEvents(cached.recentEvents || []);
        setLastSyncedAt(cached.timestamp);
        setFromCache(true);
        setError('');
        setLoading(false);
        return;
      }
    }

    setLoading(true);
    setError('');
    setFromCache(false);

    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${encodeURIComponent(clean)}`, { signal }),
        fetch(
          `https://api.github.com/users/${encodeURIComponent(clean)}/repos?sort=updated&per_page=100`,
          { signal }
        ),
      ]);

      if (userRes.status === 404) {
        throw new Error(`GitHub user "${clean}" was not found.`);
      }
      if (userRes.status === 403) {
        const resetHeader = userRes.headers.get('X-RateLimit-Reset');
        const resetNote = resetHeader
          ? ` Rate limit resets around ${new Date(Number(resetHeader) * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}.`
          : '';
        throw new Error(
          `GitHub public API rate limit reached for this network.${resetNote} Please retry shortly.`
        );
      }
      if (!userRes.ok) {
        throw new Error('Unable to load GitHub profile right now.');
      }

      const userJson = await userRes.json();
      const reposJson = reposRes.ok ? await reposRes.json() : [];
      const safeRepos = Array.isArray(reposJson) ? reposJson : [];

      const [contribRes, eventsRes] = await Promise.allSettled([
        fetch(
          `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(clean)}?y=last`,
          { signal }
        ),
        fetch(
          `https://api.github.com/users/${encodeURIComponent(clean)}/events/public?per_page=8`,
          { signal }
        ),
      ]);

      const contribData =
        contribRes.status === 'fulfilled' && contribRes.value.ok
          ? await contribRes.value.json()
          : null;

      const eventsData =
        eventsRes.status === 'fulfilled' && eventsRes.value.ok
          ? await eventsRes.value.json()
          : [];
      const safeEvents = Array.isArray(eventsData) ? eventsData : [];

      setUserData(userJson);
      setRepos(safeRepos);
      setContributions(contribData);
      setRecentEvents(safeEvents);
      setLastSyncedAt(Date.now());

      writeCache(clean, {
        userData: userJson,
        repos: safeRepos,
        contributions: contribData,
        recentEvents: safeEvents,
      });
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err.message || 'Failed to fetch live GitHub data.');
        setUserData(null);
        setRepos([]);
        setContributions(null);
        setRecentEvents([]);
      }
    } finally {
      if (!signal.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const force = refreshNonce > 0;
    loadGitHub(activeUsername.trim(), force, controller.signal);
    return () => controller.abort();
  }, [activeUsername, refreshNonce, loadGitHub]);

  const excludeKeywords = profile.githubExcludeKeywords || [];

  const stats = useMemo(() => {
    const isExcluded = (name) =>
      excludeKeywords.some((kw) => name.toLowerCase().includes(kw.toLowerCase()));

    const visibleRepos = repos.filter((r) => !isExcluded(r.name || ''));

    const totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
    const totalForks = repos.reduce((sum, r) => sum + (r.forks_count || 0), 0);
    const langCounts = {};
    visibleRepos.forEach((r) => {
      if (r.language && !r.fork) {
        langCounts[r.language] = (langCounts[r.language] || 0) + 1;
      }
    });
    const totalLangRepos = Object.values(langCounts).reduce((a, b) => a + b, 0);
    const languages = Object.entries(langCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, count]) => ({
        name,
        count,
        percent: totalLangRepos ? Math.round((count / totalLangRepos) * 100) : 0,
      }));

    const recentRepos = [...visibleRepos]
      .sort((a, b) => new Date(b.pushed_at || b.updated_at) - new Date(a.pushed_at || a.updated_at))
      .slice(0, 6);

    return { totalStars, totalForks, languages, recentRepos, isExcluded };
  }, [repos, excludeKeywords]);

  const contributionWeeks = useMemo(() => {
    const list = contributions?.contributions;
    if (!Array.isArray(list) || list.length === 0) return [];
    const slice = list.slice(-252);
    const weeks = [];
    for (let i = 0; i < slice.length; i += 7) {
      weeks.push(slice.slice(i, i + 7));
    }
    return weeks;
  }, [contributions]);

  const totalContributionsYear =
    contributions?.total?.lastYear ??
    (Array.isArray(contributions?.contributions)
      ? contributions.contributions.reduce((s, d) => s + (d.count || 0), 0)
      : null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = inputUsername.trim();
    if (trimmed === activeUsername) {
      setRefreshNonce((n) => n + 1);
    } else {
      setActiveUsername(trimmed);
    }
  };

  const handleRefresh = () => {
    if (!loading && activeUsername.trim()) {
      setRefreshNonce((n) => n + 1);
    }
  };

  return (
    <section id="github" className="relative py-24 sm:py-28 border-b border-[#281017] bg-[#0c0608]/90">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeader
            eyebrow="GITHUB CONTRIBUTIONS"
            title="Live Repositories & Activity"
            subtitle="Connected directly to the official GitHub API — displaying live public repositories, languages, stars, forks, and contribution activity with smart caching."
          />

          {/* Live Username Lookup & Refresh Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full lg:w-auto">
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 p-1.5 rounded-xl bg-[#150a0d] border border-[#3d1822] flex-1 lg:min-w-[300px]"
            >
              <Search className="w-4 h-4 text-[#86716f] ml-2.5 shrink-0" />
              <input
                type="text"
                value={inputUsername}
                onChange={(e) => setInputUsername(e.target.value)}
                placeholder="Enter GitHub username..."
                aria-label="GitHub username"
                className="w-full bg-transparent text-sm font-mono text-[#f5efe6] placeholder:text-[#86716f] focus:outline-none px-1.5 py-1.5"
              />
              <button
                type="submit"
                className="px-3.5 py-1.5 rounded-lg font-body text-xs font-medium btn-oxblood shrink-0"
              >
                Load Live
              </button>
            </form>

            <button
              type="button"
              onClick={handleRefresh}
              disabled={loading || !activeUsername.trim()}
              aria-label="Refresh GitHub data"
              title="Force refresh live GitHub data"
              className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl font-body text-xs font-medium btn-secondary disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-[#e6c687] ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>
        </div>

        {/* Loading Skeletons */}
        {loading && <GitHubSkeleton />}

        {/* Error / Rate-Limit State */}
        {!loading && error && (
          <div className="rounded-2xl p-6 border border-[#8f1d2f] bg-[#1d0a0f] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[#f5efe6]">
            <div className="flex items-start gap-3.5">
              <AlertCircle className="w-5 h-5 text-[#e6c687] shrink-0 mt-0.5" />
              <div>
                <p className="font-display font-medium">Could not load GitHub profile</p>
                <p className="mt-1 text-sm text-[#c2b3ab]">{error}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleRefresh}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl font-mono text-xs btn-secondary self-start sm:self-auto shrink-0"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retry</span>
            </button>
          </div>
        )}

        {/* Live Data Loaded */}
        {!loading && !error && userData && (
          <div className="space-y-6">
            {/* Profile & Live Stats Card */}
            <div className="card-surface rounded-2xl overflow-hidden">
              <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 border-b border-[#281017]">
                <div className="flex items-center gap-4">
                  <img
                    src={userData.avatar_url}
                    alt={userData.login}
                    className="w-14 h-14 rounded-xl border border-[#5c202c] object-cover"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-lg sm:text-xl font-semibold text-[#f5efe6]">
                        {userData.name || userData.login}
                      </h3>
                      <span className="font-mono text-xs text-[#e6c687]">
                        @{userData.login}
                      </span>
                      {lastSyncedAt && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#150a0d] border border-[#281017] font-mono text-[10px] text-[#86716f]">
                          <Clock className="w-2.5 h-2.5 text-[#b54d60]" />
                          {fromCache ? 'Cached' : 'Live'} ·{' '}
                          {new Date(lastSyncedAt).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      )}
                    </div>
                    {userData.bio && (
                      <p className="mt-1 text-sm text-[#c2b3ab] line-clamp-2 max-w-2xl">
                        {userData.bio}
                      </p>
                    )}
                  </div>
                </div>

                <a
                  href={userData.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-body text-xs font-medium btn-secondary shrink-0 self-start sm:self-auto"
                >
                  <Github className="w-4 h-4 text-[#e6c687]" />
                  <span>Visit Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* 4 Live Stat Tiles */}
              <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-[#281017]">
                <div className="p-5 sm:p-6">
                  <div className="flex items-center gap-2 font-body text-xs font-medium text-[#86716f]">
                    <BookMarked className="w-4 h-4 text-[#b54d60]" />
                    <span>Public Repos</span>
                  </div>
                  <p className="mt-2 font-display text-2xl sm:text-3xl font-medium text-[#f5efe6]">
                    {userData.public_repos ?? '—'}
                  </p>
                </div>

                <div className="p-5 sm:p-6">
                  <div className="flex items-center gap-2 font-body text-xs font-medium text-[#86716f]">
                    <Star className="w-4 h-4 text-[#e6c687]" />
                    <span>Stars Earned</span>
                  </div>
                  <p className="mt-2 font-display text-2xl sm:text-3xl font-medium text-[#f5efe6]">
                    {stats.totalStars}
                  </p>
                </div>

                <div className="p-5 sm:p-6">
                  <div className="flex items-center gap-2 font-body text-xs font-medium text-[#86716f]">
                    <GitFork className="w-4 h-4 text-[#b54d60]" />
                    <span>Total Forks</span>
                  </div>
                  <p className="mt-2 font-display text-2xl sm:text-3xl font-medium text-[#f5efe6]">
                    {stats.totalForks}
                  </p>
                </div>

                <div className="p-5 sm:p-6">
                  <div className="flex items-center gap-2 font-body text-xs font-medium text-[#86716f]">
                    <Activity className="w-4 h-4 text-[#e6c687]" />
                    <span>Contributions (1y)</span>
                  </div>
                  <p className="mt-2 font-display text-2xl sm:text-3xl font-medium text-[#f5efe6]">
                    {totalContributionsYear !== null ? totalContributionsYear : '—'}
                  </p>
                </div>
              </div>
            </div>

            {/* Contribution Activity Graph & Language Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-[1.45fr_0.55fr] gap-6">
              {/* Contribution Heatmap */}
              <div className="card-surface rounded-2xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#e6c687]" />
                    <h4 className="font-display text-base font-semibold text-[#f5efe6]">
                      Contribution Activity
                    </h4>
                  </div>
                  {totalContributionsYear !== null && (
                    <span className="font-mono text-xs text-[#c2b3ab]">
                      {totalContributionsYear} contributions in the last year
                    </span>
                  )}
                </div>

                {contributionWeeks.length > 0 ? (
                  <>
                    <div className="overflow-x-auto pb-2">
                      <div className="inline-flex gap-1">
                        {contributionWeeks.map((week, wIdx) => (
                          <div key={wIdx} className="flex flex-col gap-1">
                            {week.map((day) => {
                              const lvl = Math.min(Math.max(day.level || 0, 0), 4);
                              return (
                                <span
                                  key={day.date}
                                  title={`${day.count} contribution${day.count === 1 ? '' : 's'} on ${day.date}`}
                                  className={`w-3 h-3 rounded-[3px] border ${LEVEL_COLORS[lvl]} transition-transform hover:scale-125`}
                                />
                              );
                            })}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-end gap-1.5 font-mono text-[10px] text-[#86716f]">
                      <span>Less</span>
                      {LEVEL_COLORS.map((cls, i) => (
                        <span key={i} className={`w-2.5 h-2.5 rounded-[2px] border ${cls}`} />
                      ))}
                      <span>More</span>
                    </div>
                  </>
                ) : recentEvents.length > 0 ? (
                  <div className="space-y-2.5">
                    <p className="font-mono text-xs text-[#86716f] mb-2">
                      Recent public GitHub events:
                    </p>
                    {recentEvents
                      .filter((ev) => !stats.isExcluded(ev.repo?.name || ''))
                      .slice(0, 5)
                      .map((ev) => (
                        <div
                          key={ev.id}
                          className="flex items-center justify-between gap-3 px-3 py-2 rounded-lg bg-[#0e0608] border border-[#281017] text-xs"
                        >
                          <span className="font-mono text-[#f5efe6] truncate">
                            {ev.type.replace('Event', '')} · {ev.repo?.name}
                          </span>
                          <span className="font-mono text-[#86716f] shrink-0">
                            {formatDate(ev.created_at)}
                          </span>
                        </div>
                      ))}
                  </div>
                ) : (
                  <p className="text-sm text-[#86716f] py-6">
                    Contribution calendar data is currently unavailable for this profile.
                  </p>
                )}
              </div>

              {/* Languages Breakdown */}
              <div className="card-surface rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between gap-3 mb-4">
                    <h4 className="font-display text-base font-semibold text-[#f5efe6] whitespace-nowrap">
                      Languages
                    </h4>
                    <span className="font-mono text-[10px] text-[#86716f] whitespace-nowrap">
                      original repos
                    </span>
                  </div>

                  {stats.languages.length > 0 ? (
                    <>
                      <div className="h-2.5 w-full rounded-full overflow-hidden bg-[#0e0608] flex mb-5 border border-[#281017]">
                        {stats.languages.map((lang) => (
                          <div
                            key={lang.name}
                            style={{
                              width: `${lang.percent}%`,
                              backgroundColor: LANG_COLORS[lang.name] || '#b54d60',
                            }}
                            title={`${lang.name}: ${lang.percent}%`}
                          />
                        ))}
                      </div>
                      <ul className="space-y-2.5">
                        {stats.languages.map((lang) => (
                          <li
                            key={lang.name}
                            className="flex items-center justify-between text-xs font-mono"
                          >
                            <span className="inline-flex items-center gap-2 text-[#f5efe6]">
                              <span
                                className="w-2.5 h-2.5 rounded-full"
                                style={{
                                  backgroundColor: LANG_COLORS[lang.name] || '#b54d60',
                                }}
                              />
                              {lang.name}
                            </span>
                            <span className="text-[#c2b3ab]">
                              {lang.percent}% ({lang.count})
                            </span>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <p className="text-sm text-[#86716f]">
                      No primary repository languages reported yet.
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Recent Public Repositories */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-display text-lg font-semibold text-[#f5efe6]">
                  Public Repositories
                </h4>
                <span className="font-mono text-xs text-[#86716f]">
                  Recently updated
                </span>
              </div>

              {stats.recentRepos.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {stats.recentRepos.map((repo) => (
                    <a
                      key={repo.id}
                      href={repo.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="card-surface rounded-2xl p-5 flex flex-col justify-between hover:-translate-y-1.5 group"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <Github className="w-4 h-4 text-[#b54d60] shrink-0" />
                            <h5 className="font-display text-base font-semibold text-[#f5efe6] group-hover:text-[#e6c687] transition-colors truncate">
                              {repo.name}
                            </h5>
                          </div>
                          <ExternalLink className="w-3.5 h-3.5 text-[#86716f] group-hover:text-[#e6c687] shrink-0 mt-1" />
                        </div>
                        <p className="mt-2 text-xs sm:text-sm text-[#c2b3ab] line-clamp-2 leading-relaxed">
                          {repo.description || 'Active repository on GitHub.'}
                        </p>
                      </div>

                      <div className="mt-5 pt-3.5 border-t border-[#281017] flex items-center justify-between gap-2 font-mono text-[11px] text-[#86716f]">
                        <span className="inline-flex items-center gap-1.5 text-[#c2b3ab]">
                          <span
                            className="w-2 h-2 rounded-full"
                            style={{
                              backgroundColor: LANG_COLORS[repo.language] || '#b54d60',
                            }}
                          />
                          {repo.language || 'Code'}
                        </span>

                        <div className="flex items-center gap-3">
                          <span className="inline-flex items-center gap-1">
                            <Star className="w-3.5 h-3.5 text-[#e6c687]" />
                            {repo.stargazers_count}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <GitFork className="w-3.5 h-3.5 text-[#b54d60]" />
                            {repo.forks_count}
                          </span>
                          {repo.pushed_at && (
                            <span className="hidden sm:inline text-[10px] text-[#86716f]">
                              {formatDate(repo.pushed_at)}
                            </span>
                          )}
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              ) : (
                <div className="card-surface rounded-2xl p-6 text-sm text-[#c2b3ab]">
                  Visit{' '}
                  <a
                    href={userData.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#e6c687] underline underline-offset-4"
                  >
                    github.com/{userData.login}
                  </a>{' '}
                  to see all activity.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
