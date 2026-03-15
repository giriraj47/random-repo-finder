'use client';

import React, { useState, useEffect, useCallback } from 'react';
import RepoHeader from './RepoHeader';
import FileTree from './FileTree';
import ContentViewer from './ContentViewer';
import RepoNavigation from './RepoNavigation';
import { useRepoCache } from '../../hooks/useRepoCache';
import { fetchRepositories } from '../../lib/github';

export default function RepoDashboard({ initialRepos, initialIndex, language }) {
  // --- repository state ---
  const [repos, setRepos] = useState(initialRepos);
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [viewedIndices, setViewedIndices] = useState(new Set([initialIndex]));
  const [page, setPage] = useState(1);

  // --- UI state ---
  const [activeFile, setActiveFile] = useState(null);
  const [expandedDirs, setExpandedDirs] = useState(new Set());

  // --- loading state ---
  const [isFetchingRepos, setIsFetchingRepos] = useState(false);
  const [loadingDirs, setLoadingDirs] = useState(new Set());
  const [loadingContent, setLoadingContent] = useState(false);
  const [isFileLoading, setIsFileLoading] = useState(false);

  // --- cache hook ---
  const { loadInitialRepoData, getDirectory, getFile, getRepoData } = useRepoCache();

  const currentRepo = repos[currentIndex];
  const repoData = getRepoData(currentRepo?.id);

  // --- API / Logic Handlers ---

  const handleFetchBatch = useCallback(async () => {
    setIsFetchingRepos(true);
    const nextPage = page + 1;
    const items = await fetchRepositories(language, nextPage);
    if (items.length > 0) {
      setRepos(prev => [...prev, ...items]);
      setPage(nextPage);
    }
    setIsFetchingRepos(false);
    return items;
  }, [language, page]);

  const handleNextRepo = async () => {
    const availableIndices = repos
      .map((_, i) => i)
      .filter(i => !viewedIndices.has(i));

    let nextIdx;
    if (availableIndices.length === 0) {
      const newItems = await handleFetchBatch();
      if (newItems.length > 0) {
        nextIdx = repos.length; // First index of the new batch
      }
    } else {
      nextIdx = availableIndices[Math.floor(Math.random() * availableIndices.length)];
    }

    if (nextIdx !== undefined) {
      setCurrentIndex(nextIdx);
      setViewedIndices(prev => new Set(prev).add(nextIdx));
    }
  };

  const handleFolderToggle = async (path) => {
    const newExpanded = new Set(expandedDirs);
    if (newExpanded.has(path)) {
      newExpanded.delete(path);
    } else {
      newExpanded.add(path);
      
      // Check if we need to fetch children (they aren't in the tree list yet)
      const hasChildrenLoaded = repoData.tree.some(
        item => item.path.startsWith(path + '/') && item.path !== path
      );
      
      if (!hasChildrenLoaded) {
        setLoadingDirs(prev => new Set(prev).add(path));
        await getDirectory(currentRepo, path);
        setLoadingDirs(prev => {
          const next = new Set(prev);
          next.delete(path);
          return next;
        });
      }
    }
    setExpandedDirs(newExpanded);
  };

  const handleFileClick = async (path) => {
    setIsFileLoading(true);
    const content = await getFile(currentRepo, path);
    if (content !== null) {
      setActiveFile(path);
    }
    setIsFileLoading(false);
  };

  // --- Effects ---

  // Load README and Root Tree for the current repo
  useEffect(() => {
    if (currentRepo) {
      setLoadingContent(true);
      loadInitialRepoData(currentRepo).finally(() => {
        setLoadingContent(false);
      });
    }
  }, [currentRepo, loadInitialRepoData]);

  // Reset UI state when switching repositories
  useEffect(() => {
    if (currentRepo?.id) {
      setActiveFile(null);
      setExpandedDirs(new Set());
    }
  }, [currentRepo?.id]);

  if (!currentRepo) return null;

  return (
    <div className="w-full flex flex-col h-full space-y-4">
      <RepoHeader 
        repo={currentRepo} 
        isLoading={loadingContent} 
      />

      <div className="flex flex-col lg:flex-row gap-4 flex-grow min-h-0">
        <FileTree 
          treeData={repoData.tree}
          expandedDirs={expandedDirs}
          loadingDirs={loadingDirs}
          activeFile={activeFile}
          onFileClick={handleFileClick}
          onFolderToggle={handleFolderToggle}
          isLoading={loadingContent}
        />

        <ContentViewer 
          repo={currentRepo}
          activeFile={activeFile}
          fileContent={repoData.files[activeFile]}
          readmeContent={repoData.readme}
          isLoading={loadingContent}
          isFileLoading={isFileLoading}
          onCloseFile={() => setActiveFile(null)}
        />
      </div>

      <RepoNavigation 
        onNextClick={handleNextRepo}
        isFetching={isFetchingRepos}
        language={language}
      />
    </div>
  );
}
