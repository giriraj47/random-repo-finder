import React, { useMemo } from 'react';
import { Folder, RefreshCw } from 'lucide-react';
import TreeItem from './TreeItem';
import { GitHubTreeItem } from '../../types/github';

interface FileTreeProps {
  treeData: GitHubTreeItem[];
  expandedDirs: Set<string>;
  loadingDirs: Set<string>;
  activeFile: string | null;
  onFileClick: (path: string) => void;
  onFolderToggle: (path: string) => void;
  isLoading: boolean;
}

/**
 * File tree container component
 */
const FileTree: React.FC<FileTreeProps> = ({ 
  treeData, 
  expandedDirs, 
  loadingDirs, 
  activeFile, 
  onFileClick, 
  onFolderToggle,
  isLoading
}) => {
  // Memoize sorted root items
  const sortedRootItems = useMemo(() => {
    return treeData
      .filter(item => !item.path.includes('/'))
      .sort((a, b) => {
        if (a.type === b.type) return a.name.localeCompare(b.name);
        return (a.type === 'dir' || a.type === 'tree') ? -1 : 1;
      });
  }, [treeData]);

  return (
    <div className="w-full lg:w-1/3 bg-white rounded-xl shadow-sm border border-neutral-200 overflow-hidden flex flex-col h-full">
      <div className="bg-neutral-100 border-b border-neutral-200 py-2.5 px-4 font-bold text-xs tracking-wider uppercase text-neutral-700 flex items-center shrink-0">
        <Folder className="w-3.5 h-3.5 mr-1.5" />
        Files
      </div>
      <div className="overflow-y-auto p-2 custom-scrollbar flex-grow bg-white">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-full space-y-2 text-neutral-400">
            <RefreshCw className="w-5 h-5 animate-spin" />
            <span className="text-[10px] uppercase font-bold tracking-widest">Loading Tree...</span>
          </div>
        ) : sortedRootItems.length > 0 ? (
          sortedRootItems.map(item => (
            <TreeItem 
              key={item.path}
              item={item}
              expandedDirs={expandedDirs}
              loadingDirs={loadingDirs}
              activeFile={activeFile}
              onFileClick={onFileClick}
              onFolderToggle={onFolderToggle}
              treeData={treeData}
            />
          ))
        ) : (
          <div className="p-4 text-center text-neutral-400 italic text-xs">Empty repository</div>
        )}
      </div>
    </div>
  );
};

export default FileTree;
