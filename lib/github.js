/**
 * Fetch a batch of trending repositories for a language via internal API
 */
export async function fetchRepositories(language = "javascript", page = 1, perPage = 30) {
  try {
    const response = await fetch(`/api/github/search?language=${encodeURIComponent(language)}&page=${page}`);
    if (!response.ok) throw new Error('Failed to fetch repositories');
    return await response.json();
  } catch (error) {
    console.error("Error fetching repositories:", error);
    return [];
  }
}

/**
 * Fetch the root tree of a repository via internal API
 */
export async function fetchRepositoryTree(owner, repo, branch = 'main') {
  try {
    const response = await fetch(`/api/github/repoTree?owner=${owner}&repo=${repo}&branch=${branch}`);
    if (!response.ok) throw new Error('Failed to fetch repository tree');
    return await response.json();
  } catch (error) {
    console.error("Error fetching repository tree:", error);
    return [];
  }
}

/**
 * Fetch content of a specific file or directory via internal API
 */
export async function fetchFileContent(owner, repo, path, branch = 'main') {
  try {
    const response = await fetch(`/api/github/file?owner=${owner}&repo=${repo}&path=${encodeURIComponent(path)}&branch=${branch}`);
    if (!response.ok) throw new Error('Failed to fetch file content');
    return await response.json();
  } catch (error) {
    console.error(`Error fetching content for ${path}:`, error);
    return null;
  }
}

/**
 * Fetch the README of a repository via internal API
 */
export async function fetchReadme(owner, repo) {
  try {
    const response = await fetch(`/api/github/readme?owner=${owner}&repo=${repo}`);
    if (!response.ok) throw new Error('Failed to fetch README');
    return await response.text();
  } catch (error) {
    console.error("Error fetching README:", error);
    return null;
  }
}
