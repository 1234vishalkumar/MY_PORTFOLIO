import { useEffect, useState } from 'react';

export interface GitHubRepoMeta {
  stars: number;
  forks: number;
  language: string | null;
  updatedAt: string;
}

function parseGitHubPath(url?: string): string | null {
  if (!url) return null;
  const match = url.match(/^https?:\/\/github\.com\/([^/]+)\/([^/?#]+)/i);
  if (!match) return null;
  return `${match[1]}/${match[2].replace(/\.git$/i, '')}`;
}

/**
 * Fetches public GitHub repository metadata with silent graceful fallback
 * if rate-limited or offline. No tokens or credentials required.
 */
export function useGitHubRepo(githubUrl?: string): GitHubRepoMeta | null {
  const [meta, setMeta] = useState<GitHubRepoMeta | null>(null);

  useEffect(() => {
    const repoPath = parseGitHubPath(githubUrl);
    if (!repoPath) {
      setMeta(null);
      return;
    }

    const controller = new AbortController();
    fetch(`https://api.github.com/repos/${repoPath}`, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { stargazers_count?: number; forks_count?: number; language?: string | null; pushed_at?: string } | null) => {
        if (!data || typeof data.pushed_at !== 'string') return;
        setMeta({
          stars: data.stargazers_count ?? 0,
          forks: data.forks_count ?? 0,
          language: data.language ?? null,
          updatedAt: new Date(data.pushed_at).toLocaleDateString('en-US', {
            month: 'short',
            year: 'numeric',
          }),
        });
      })
      .catch(() => {
        // Silent graceful fallback on network/rate-limit errors
      });

    return () => controller.abort();
  }, [githubUrl]);

  return meta;
}
