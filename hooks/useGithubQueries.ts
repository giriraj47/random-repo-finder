import { useQuery, useQueries, useInfiniteQuery, UseQueryResult, UseInfiniteQueryResult } from '@tanstack/react-query';
import {
  fetchRepositories,
  fetchRepositoryTree,
  fetchFileContent,
  fetchReadme,
} from '../lib/github';
import { decodeBase64 } from '../utils/githubUtils';
import { GitHubRepository, GitHubTreeItem, GitHubFileContent } from '../types/github';

// ─── Time constants ────────────────────────────────────────────────────────────
const ONE_HOUR = 60 * 60 * 1000;
const FIVE_MINUTES = 5 * 60 * 1000;

// ─── Repository list (infinite pagination) ────────────────────────────────────
/**
 * Fetches a paginated list of repos for a language.
 * Accepts `initialRepos` (from SSR) to seed the first page.
 *
 * Query key: ['repos', language]
 */
export function useRepositories(
  language: string,
  initialRepos: GitHubRepository[] | undefined,
  searchTerm: string = ""
): UseInfiniteQueryResult<{ pages: GitHubRepository[][]; pageParams: any[] }, Error> {
  return useInfiniteQuery({
    queryKey: ['repos', language, searchTerm],
    queryFn: ({ pageParam }) => fetchRepositories(language, pageParam as number, 30, searchTerm),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) =>
      lastPage.length > 0 ? allPages.length + 1 : undefined,
    // Seed from SSR data so the client never re-fetches page 1 on first load
    initialData: initialRepos
      ? { pages: [initialRepos], pageParams: [1] }
      : undefined,
    staleTime: FIVE_MINUTES,
  }) as any; // Cast because of complex type mismatch with initialData and Next.js
}

// ─── Repository file tree ─────────────────────────────────────────────────────
/**
 * Fetches the root-level tree (files + folders) for a repository.
 *
 * Query key: ['repoTree', repo.id]
 * staleTime: 1 hour  (trees rarely change mid-session)
 */
export function useRepoTree(repo: GitHubRepository | undefined | null): UseQueryResult<GitHubTreeItem[], Error> {
  return useQuery({
    queryKey: ['repoTree', repo?.id],
    queryFn: () =>
      fetchRepositoryTree(repo!.owner.login, repo!.name, repo!.default_branch),
    enabled: !!repo,
    staleTime: ONE_HOUR,
    // Normalise to always return an array
    select: (data) => (Array.isArray(data) ? data : []),
  });
}

// ─── README content ───────────────────────────────────────────────────────────
/**
 * Fetches the rendered README markdown text for a repository.
 *
 * Query key: ['readme', repo.id]
 * staleTime: 1 hour
 */
export function useReadme(repo: GitHubRepository | undefined | null): UseQueryResult<string | null, Error> {
  return useQuery({
    queryKey: ['readme', repo?.id],
    queryFn: () => fetchReadme(repo!.owner.login, repo!.name),
    enabled: !!repo,
    staleTime: ONE_HOUR,
  });
}

// ─── File content ─────────────────────────────────────────────────────────────
/**
 * Fetches and decodes the content of a single file.
 * Only runs when `path` is truthy (i.e. a file is selected).
 *
 * Query key: ['file', repo.id, path]
 * staleTime: Infinity — file content is immutable within a session
 */
export function useFileContent(repo: GitHubRepository | undefined | null, path: string | undefined | null): UseQueryResult<string | null, Error> {
  return useQuery({
    queryKey: ['file', repo?.id, path],
    queryFn: async () => {
      const data = await fetchFileContent(
        repo!.owner.login,
        repo!.name,
        path!,
        repo!.default_branch
      );
      if (data && !Array.isArray(data) && data.content) {
        return decodeBase64(data.content);
      }
      return null;
    },
    enabled: !!repo && !!path,
    staleTime: Infinity,
  });
}

// ─── Directory contents ───────────────────────────────────────────────────────
/**
 * Watches the `expandedDirs` Set and fires individual queries for each
 * directory that hasn't been fetched yet.  Uses `useQueries` so the number
 * of concurrent fetches matches the number of open directories.
 *
 * Query key per dir: ['dir', repo.id, path]
 * staleTime: Infinity — directory listings don't change mid-session
 *
 * Returns:
 *   dirContents  — { [path]: TreeItem[] }   map of already-fetched dirs
 *   loadingDirs  — Set<string>              dirs currently being fetched
 */
export function useDirectoryContents(repo: GitHubRepository | undefined | null, expandedDirs: Set<string>) {
  // Convert to a stable array so useQueries doesn't change hook call order unexpectedly
  const dirPaths = [...expandedDirs].sort();

  const results = useQueries({
    queries: dirPaths.map((path) => ({
      queryKey: ['dir', repo?.id, path],
      queryFn: async () => {
        const contents = await fetchFileContent(
          repo!.owner.login,
          repo!.name,
          path,
          repo!.default_branch
        );
        return Array.isArray(contents) ? contents : [];
      },
      enabled: !!repo,
      staleTime: Infinity,
    })),
  });

  const loadingDirs = new Set(
    dirPaths.filter((_, i) => results[i]?.isLoading || results[i]?.isFetching)
  );

  const dirContents: Record<string, GitHubTreeItem[]> = {};
  dirPaths.forEach((path, i) => {
    if (results[i]?.data) {
      dirContents[path] = results[i].data as GitHubTreeItem[];
    }
  });

  return { dirContents, loadingDirs };
}
