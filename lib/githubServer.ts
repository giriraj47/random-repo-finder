import { Octokit } from "@octokit/core";
import cache from "./cache";
import { GitHubRepository, GitHubTreeItem, GitHubFileContent } from "../types/github";

const octokit = new Octokit({
  auth: process.env.GITHUB_TOKEN
});

/**
 * Fetch a batch of trending repositories for a language
 */
export async function fetchRepositoriesServer(
  language: string = "javascript",
  page: number = 1,
  perPage: number = 30,
  searchTerm: string = ""
): Promise<GitHubRepository[]> {
  const cacheKey = `search-${language}-${searchTerm}-${page}`;
  const cachedData = cache.get<GitHubRepository[]>(cacheKey);
  if (cachedData) return cachedData;

  let query = "";
  if (searchTerm && language) {
    query = `${searchTerm} in:name,description language:${language}`;
  } else if (searchTerm) {
    query = `${searchTerm} in:name,description`;
  } else if (language) {
    query = `language:${language}`;
  } else {
    query = "stars:>1";
  }
  
  const response = await octokit.request("GET /search/repositories", {
    q: query,
    sort: "stars" as any,
    order: "desc" as any,
    per_page: perPage,
    page: page,
    headers: {
      "X-GitHub-Api-Version": "2022-11-28"
    }
  });

  const items = (response.data as any).items || [];
  cache.set(cacheKey, items);
  return items;
}

/**
 * Fetch the root tree of a repository
 */
export async function fetchRepositoryTreeServer(
  owner: string,
  repo: string,
  branch: string = 'main'
): Promise<GitHubTreeItem[]> {
  const cacheKey = `tree-${owner}-${repo}-${branch}`;
  const cachedData = cache.get<GitHubTreeItem[]>(cacheKey);
  if (cachedData) return cachedData;

  const response = await octokit.request("GET /repos/{owner}/{repo}/contents", {
    owner,
    repo,
    ref: branch,
    headers: {
      "X-GitHub-Api-Version": "2022-11-28"
    }
  });
  const data = Array.isArray(response.data) ? (response.data as GitHubTreeItem[]) : [];
  cache.set(cacheKey, data);
  return data;
}

/**
 * Fetch content of a specific file or directory
 */
export async function fetchFileContentServer(
  owner: string,
  repo: string,
  path: string,
  branch: string = 'main'
): Promise<GitHubFileContent | GitHubTreeItem[]> {
  const cacheKey = `file-${owner}-${repo}-${path}-${branch}`;
  const cachedData = cache.get<GitHubFileContent | GitHubTreeItem[]>(cacheKey);
  if (cachedData) return cachedData;

  const response = await octokit.request("GET /repos/{owner}/{repo}/contents/{path}", {
    owner,
    repo,
    path,
    ref: branch,
    headers: {
      "X-GitHub-Api-Version": "2022-11-28"
    }
  });
  const data = response.data as GitHubFileContent | GitHubTreeItem[];
  cache.set(cacheKey, data);
  return data;
}

/**
 * Fetch the README of a repository
 */
export async function fetchReadmeServer(
  owner: string,
  repo: string
): Promise<string> {
  const cacheKey = `readme-${owner}-${repo}`;
  const cachedData = cache.get<string>(cacheKey);
  if (cachedData) return cachedData;

  const response = await octokit.request("GET /repos/{owner}/{repo}/readme", {
    owner,
    repo,
    headers: {
      "X-GitHub-Api-Version": "2022-11-28",
      "Accept": "application/vnd.github.raw"
    }
  });
  const data = response.data as unknown as string;
  cache.set(cacheKey, data);
  return data;
}
