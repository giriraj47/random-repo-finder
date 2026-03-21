'use client';

import React, { useState, useMemo, useCallback } from 'react';
import RepoHeader from './RepoHeader';
import FileTree from './FileTree';
import ContentViewer from './ContentViewer';
import RepoNavigation from './RepoNavigation';
import {
  useRepositories,
  useRepoTree,
  useReadme,
  useFileContent,
  useDirectoryContents,
} from '../../hooks/useGithubQueries';
import { GitHubRepository, GitHubTreeItem } from '../../types/github';

interface RepoDashboardProps {
  initialRepos: GitHubRepository[];
  initialIndex: number;
  language: string;
  searchTerm?: string;
}

export default function RepoDashboard({ initialRepos, initialIndex, language, searchTerm = "" }: RepoDashboardProps) {
  // ─── Local UI state ──────────────────────────────────────────────────────────
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [viewedIndices, setViewedIndices] = useState(new Set([initialIndex]));
  const [activeFile, setActiveFile] = useState<string | null>(null);
  const [expandedDirs, setExpandedDirs] = useState(new Set<string>());

  // ─── Server state (React Query) ──────────────────────────────────────────────

  // Paginated repo list — seeded with SSR initialRepos so page 1 is never re-fetched
  const { data: repoPages, fetchNextPage, isFetchingNextPage } = useRepositories(
    language,
    initialRepos,
    searchTerm
  );
  const repos = repoPages?.pages.flat() ?? initialRepos;
  const currentRepo = repos[currentIndex];

  // Root-level file tree for the active repo (cached 1 hour)
  const { data: rootTree = [], isLoading: isLoadingTree } = useRepoTree(currentRepo);

  // README markdown for the active repo (cached 1 hour)
  const { data: readmeContent, isLoading: isLoadingReadme } = useReadme(currentRepo);

  // Decoded content of the currently open file (cached forever, only fetches when a file is selected)
  const { data: fileContent, isLoading: isFileLoading } = useFileContent(
    currentRepo,
    activeFile
  );

  // One query per expanded directory — automatically fires when expandedDirs changes
  const { dirContents, loadingDirs } = useDirectoryContents(currentRepo, expandedDirs);

  // Combined "initial load" flag shown in the header and content area
  const isLoading = isLoadingTree || isLoadingReadme;

  // ─── Build merged flat tree ───────────────────────────────────────────────────
  // Merge root items with any directory children that have been fetched
  const fullTree = useMemo(() => {
    const merged = [...rootTree];
    const existingPaths = new Set(merged.map((item) => item.path));

    for (const items of Object.values(dirContents)) {
      items.forEach((item) => {
        if (!existingPaths.has(item.path)) {
          merged.push(item);
          existingPaths.add(item.path);
        }
      });
    }

    return merged;
  }, [rootTree, dirContents]);



  // ─── Handlers ────────────────────────────────────────────────────────────────

  const handleNextRepo = useCallback(async () => {
    const availableIndices = repos
      .map((_, i) => i)
      .filter((i) => !viewedIndices.has(i));

    let nextIdx: number | undefined;

    if (availableIndices.length === 0) {
      // All cached repos have been seen — fetch the next page
      const result = await fetchNextPage();
      const allRepos = (result.data as any)?.pages.flat() ?? [];
      if (allRepos.length > repos.length) {
        nextIdx = repos.length; // first index of the newly fetched batch
      }
    } else {
      nextIdx =
        availableIndices[Math.floor(Math.random() * availableIndices.length)];
    }

    if (nextIdx !== undefined) {
      setCurrentIndex(nextIdx);
      setViewedIndices((prev) => new Set(prev).add(nextIdx!));
      // Reset file/folder UI state for the incoming repo
      setActiveFile(null);
      setExpandedDirs(new Set());
    }
  }, [repos, viewedIndices, fetchNextPage]);

  // Toggle a directory open/closed.
  // No manual fetch needed — useDirectoryContents watches expandedDirs and fires queries automatically.
  const handleFolderToggle = useCallback((path: string) => {
    setExpandedDirs((prev) => {
      const next = new Set(prev);
      if (next.has(path)) {
        next.delete(path);
      } else {
        next.add(path);
      }
      return next;
    });
  }, []);

  // Select a file — useFileContent will begin fetching automatically
  const handleFileClick = useCallback((path: string) => {
    setActiveFile(path);
  }, []);

  if (!currentRepo) return null;

  return (
    <div className="w-full flex flex-col h-full space-y-4">
      <RepoHeader repo={currentRepo} isLoading={isLoading} />

      <div className="flex flex-col lg:flex-row gap-4 flex-grow min-h-0">
        <FileTree
          treeData={fullTree}
          expandedDirs={expandedDirs}
          loadingDirs={loadingDirs}
          activeFile={activeFile}
          onFileClick={handleFileClick}
          onFolderToggle={handleFolderToggle}
          isLoading={isLoadingTree}
        />

        <ContentViewer
          repo={currentRepo}
          activeFile={activeFile}
          fileContent={fileContent ?? null}
          readmeContent={readmeContent ?? null}
          isLoading={isLoading}
          isFileLoading={isFileLoading}
          onCloseFile={() => setActiveFile(null)}
        />
      </div>

      <RepoNavigation
        onNextClick={handleNextRepo}
        isFetching={isFetchingNextPage}
        language={language}
      />
    </div>
  );
}
