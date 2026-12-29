import { cache, createElement, Fragment, type ReactNode } from "react";
import siteData from "@/resources/site-data";

// All previous third-party stats scraping (codeshare.me) has been removed.
// This file now only reads public repository data from GitHub for siteData.github.username.

export type LiveStats = Record<string, Record<string, string>>;

/** 2840 -> "2.8K", 3200000 -> "3.2M". */
export function compact(n: number): string {
  for (const [size, unit] of [[1_000_000, "M"], [1_000, "K"]] as const) {
    if (n >= size) return `${(n / size).toFixed(1).replace(/\.0$/, "")}${unit}`;
  }
  return String(n);
}

export type Repo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  fork: boolean;
};

/** The owner's public repositories, from the GitHub API. */
export const getRepos = cache(async (): Promise<Repo[]> => {
  try {
    const response = await fetch(
      `https://api.github.com/users/${siteData.github.username}/repos?per_page=100&type=owner&sort=updated`,
      {
        headers: { Accept: "application/vnd.github+json", "User-Agent": "sindhu-portfolio" },
        next: { revalidate: 3600 },
      },
    );
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const excluded = new Set((siteData.github.exclude ?? []).map((name) => name.toLowerCase()));
    return ((await response.json()) as Repo[]).filter(
      (repo) => !repo.fork && !excluded.has(repo.name.toLowerCase()),
    );
  } catch (error) {
    console.error(`GitHub repositories unreadable: ${(error as Error).message}`);
    return [];
  }
});

export const getLiveStats = cache(async (): Promise<LiveStats> => {
  const repos = await getRepos();
  const stars = repos.reduce((sum, repo) => sum + repo.stargazers_count, 0);
  return {
    github: {
      stars: compact(stars),
      repos: String(repos.length),
    },
  };
});

const TOKEN = /%([a-z]+)\.([a-z]+)%/g;

/** Replaces `%project.key%` tokens if present. Unknown tokens are left as is. */
export function fillStats(text: string, stats: LiveStats): string {
  return text.replace(TOKEN, (token, project: string, key: string) => stats[project]?.[key] ?? token);
}

/**
 * fillStats() for text that is rendered: `**words**` get a marker swipe behind them.
 */
export function renderStats(content: string, stats: LiveStats): ReactNode {
  const parts = fillStats(content, stats).split(/\*\*(.+?)\*\*/g);
  return createElement(
    Fragment,
    null,
    ...parts.map((part, i) => (i % 2 === 1 ? createElement("mark", { key: i }, part) : part)),
  );
}
