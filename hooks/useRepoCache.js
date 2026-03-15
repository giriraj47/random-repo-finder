import { useState, useCallback } from 'react';
import { fetchRepositoryTree, fetchFileContent } from '../lib/github';
import { decodeBase64 } from '../utils/githubUtils';

/**
 * Custom hook to manage repository data caching and fetching logic
 */
export function useRepoCache() {
  // Store is structured as: { [repoId]: { readme, tree, dirs: { [path]: items }, files: { [path]: content } } }
  const [cache, setCache] = useState({});

  /**
   * Initializes or retrieves a repo's bucket from state
   */
  const getRepoData = useCallback((repoId) => {
    return cache[repoId] || { readme: null, tree: [], dirs: {}, files: {} };
  }, [cache]);

  /**
   * Fetches and caches the root tree and readme in one go
   */
  const loadInitialRepoData = useCallback(async (repo) => {
    if (!repo || cache[repo.id]?.tree?.length > 0) return cache[repo.id];

    try {
      // 1. Fetch the root tree first to unify logic and find the README file
      const tree = await fetchRepositoryTree(repo.owner.login, repo.name, repo.default_branch);
      const rootTree = Array.isArray(tree) ? tree : [];

      // 2. Identify the README file (case-insensitive check)
      const readmeItem = rootTree.find(item => 
        item.type === 'file' && 
        item.name.toLowerCase().startsWith('readme')
      );

      // 3. Fetch README content only if it exists
      let readmeContent = null;
      if (readmeItem) {
        const data = await fetchFileContent(repo.owner.login, repo.name, readmeItem.path, repo.default_branch);
        if (data && data.content) {
          readmeContent = decodeBase64(data.content);
        }
      }

      const updatedRepoData = {
        readme: readmeContent,
        tree: rootTree,
        dirs: {},
        files: {}
      };

      setCache(prev => ({
        ...prev,
        [repo.id]: updatedRepoData
      }));

      return updatedRepoData;
    } catch (error) {
      console.error("Failed to load initial repo data", error);
      return null;
    }
  }, [cache]);

  /**
   * Gets or fetches directory contents
   */
  const getDirectory = useCallback(async (repo, path) => {
    const repoData = getRepoData(repo.id);
    
    // check if we already have these children in the tree or directory cache
    if (repoData.dirs[path]) return repoData.dirs[path];

    try {
      const contents = await fetchFileContent(repo.owner.login, repo.name, path, repo.default_branch);
      const items = Array.isArray(contents) ? contents : [];

      setCache(prev => {
        const current = prev[repo.id] || { readme: null, tree: [], dirs: {}, files: {} };
        
        // Merge new items into the main tree list (avoiding duplicates)
        const existingPaths = new Set(current.tree.map(t => t.path));
        const newItems = items.filter(i => !existingPaths.has(i.path));
        
        return {
          ...prev,
          [repo.id]: {
            ...current,
            tree: [...current.tree, ...newItems],
            dirs: { ...current.dirs, [path]: items }
          }
        };
      });

      return items;
    } catch (error) {
      console.error(`Failed to load directory: ${path}`, error);
      return [];
    }
  }, [getRepoData]);

  /**
   * Gets or fetches file contents
   */
  const getFile = useCallback(async (repo, path) => {
    const repoData = getRepoData(repo.id);
    if (repoData.files[path]) return repoData.files[path];

    try {
      const data = await fetchFileContent(repo.owner.login, repo.name, path, repo.default_branch);
      
      if (data && data.content) {
        const decoded = decodeBase64(data.content);
        
        setCache(prev => {
          const current = prev[repo.id] || { readme: null, tree: [], dirs: {}, files: {} };
          return {
            ...prev,
            [repo.id]: {
              ...current,
              files: { ...current.files, [path]: decoded }
            }
          };
        });
        
        return decoded;
      }
      return null;
    } catch (error) {
      console.error(`Failed to load file: ${path}`, error);
      return null;
    }
  }, [getRepoData]);

  return {
    cache,
    loadInitialRepoData,
    getDirectory,
    getFile,
    getRepoData
  };
}
