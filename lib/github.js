import { Octokit } from "@octokit/core";

export const octokit = new Octokit({
  auth: process.env.GITHUB_TOKEN
});

/**
 * Fetch a batch of trending repositories for a language
 */
export async function fetchRepositories(language = "javascript", page = 1, perPage = 30) {
  try {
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

    return response.data.items || [];
  } catch (error) {
    console.error("Error fetching repositories:", error);
    return [];
  }
}

/**
 * Fetch the root tree of a repository
 */
export async function fetchRepositoryTree(owner, repo, branch = 'main') {
  try {
    const response = await octokit.request("GET /repos/{owner}/{repo}/contents", {
      owner,
      repo,
      ref: branch,
      headers: {
        "X-GitHub-Api-Version": "2022-11-28"
      }
    });
    return Array.isArray(response.data) ? response.data : [];
  } catch (error) {
    console.error("Error fetching repository tree:", error);
    return [];
  }
}

/**
 * Fetch content of a specific file or directory
 */
export async function fetchFileContent(owner, repo, path, branch = 'main') {
  try {
    const response = await octokit.request("GET /repos/{owner}/{repo}/contents/{path}", {
      owner,
      repo,
      path,
      ref: branch,
      headers: {
        "X-GitHub-Api-Version": "2022-11-28"
      }
    });
    return response.data;
  } catch (error) {
    console.error(`Error fetching content for ${path}:`, error);
    return null;
  }
}

/**
 * Fetch the README of a repository. 
 * Using the dedicated /readme endpoint as it automatically finds 
 * the correct file (README, README.md, README.textile etc.)
 * but returning raw content logic as requested.
 */
export async function fetchReadme(owner, repo) {
  try {
    const response = await octokit.request("GET /repos/{owner}/{repo}/readme", {
      owner,
      repo,
      headers: {
        "X-GitHub-Api-Version": "2022-11-28",
        "Accept": "application/vnd.github.raw"
      }
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching README:", error);
    return null;
  }
}
