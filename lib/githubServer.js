import { Octokit } from "@octokit/core";
import cache from "./cache";

const octokit = new Octokit({
  auth: process.env.GITHUB_TOKEN
});

/**
 * Fetch a batch of trending repositories for a language
 */
export async function fetchRepositoriesServer(language = "javascript", page = 1, perPage = 30) {
  const cacheKey = `search-${language}-${page}`;
  const cachedData = cache.get(cacheKey);
  if (cachedData) return cachedData;

  const query = language ? `language:${language}` : "stars:>1";
  
  const response = await octokit.request("GET /search/repositories", {
    q: query,
    sort: "stars",
    order: "desc",
    per_page: perPage,
    page: page,
    headers: {
      "X-GitHub-Api-Version": "2022-11-28"
    }
  });

  const items = response.data.items || [];
  cache.set(cacheKey, items);
  return items;
}

/**
 * Fetch the root tree of a repository
 */
export async function fetchRepositoryTreeServer(owner, repo, branch = 'main') {
  const cacheKey = `tree-${owner}-${repo}-${branch}`;
  const cachedData = cache.get(cacheKey);
  if (cachedData) return cachedData;

  const response = await octokit.request("GET /repos/{owner}/{repo}/contents", {
    owner,
    repo,
    ref: branch,
    headers: {
      "X-GitHub-Api-Version": "2022-11-28"
    }
  });
  const data = Array.isArray(response.data) ? response.data : [];
  cache.set(cacheKey, data);
  return data;
}

/**
 * Fetch content of a specific file or directory
 */
export async function fetchFileContentServer(owner, repo, path, branch = 'main') {
  const cacheKey = `file-${owner}-${repo}-${path}-${branch}`;
  const cachedData = cache.get(cacheKey);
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
  cache.set(cacheKey, response.data);
  return response.data;
}

/**
 * Fetch the README of a repository
 */
export async function fetchReadmeServer(owner, repo) {
  const cacheKey = `readme-${owner}-${repo}`;
  const cachedData = cache.get(cacheKey);
  if (cachedData) return cachedData;

  const response = await octokit.request("GET /repos/{owner}/{repo}/readme", {
    owner,
    repo,
    headers: {
      "X-GitHub-Api-Version": "2022-11-28",
      "Accept": "application/vnd.github.raw"
    }
  });
  cache.set(cacheKey, response.data);
  return response.data;
}
