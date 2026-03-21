import React from 'react';
import { ChevronRight, ChevronDown, File, Folder, Loader2 } from 'lucide-react';
import { GitHubTreeItem } from '../../types/github';

interface TreeItemProps {
  item: GitHubTreeItem;
  depth?: number;
  expandedDirs: Set<string>;
  loadingDirs: Set<string>;
  activeFile: string | null;
  onFileClick: (path: string) => void;
  onFolderToggle: (path: string) => void;
  treeData: GitHubTreeItem[];
}

/**
 * Individual item renderer for the file tree
 */
const TreeItem: React.FC<TreeItemProps> = ({ 
  item, 
  depth = 0, 
  expandedDirs, 
  loadingDirs, 
  activeFile, 
  onFileClick, 
  onFolderToggle, 
  treeData 
}) => {
  const isExpanded = expandedDirs.has(item.path);
  const isFile = item.type === 'file' || item.type === 'blob';
  const isLoading = loadingDirs.has(item.path);
  
  const pathParts = item.path.split('/');
  
  // Calculate visibility based on parents
  if (depth > 0) {
    const parentPath = pathParts.slice(0, -1).join('/');
    if (!expandedDirs.has(parentPath)) return null;
  } else if (pathParts.length > 1) {
    // Only render root level items here; nested items are handled by recursion
    return null; 
  }

  // Get immediate children if expanded
  const children = !isFile && isExpanded 
    ? treeData
        .filter(child => {
          const childParts = child.path.split('/');
          return childParts.length === pathParts.length + 1 && child.path.startsWith(item.path + '/');
        })
        .sort((a, b) => {
          if (a.type === b.type) return a.name.localeCompare(b.name);
          return (a.type === 'dir' || a.type === 'tree') ? -1 : 1;
        })
    : [];

  return (
    <div key={item.path}>
      <button
        onClick={() => isFile ? onFileClick(item.path) : onFolderToggle(item.path)}
        className={`w-full text-left flex items-center py-1 px-2 rounded hover:bg-neutral-100 transition-colors group ${activeFile === item.path ? 'bg-blue-50 text-blue-600' : 'text-neutral-600'}`}
        style={{ paddingLeft: `${depth * 12 + 8}px` }}
      >
        {!isFile && (
          isLoading 
            ? <Loader2 className="w-3.5 h-3.5 mr-1 shrink-0 animate-spin text-blue-500" />
            : isExpanded ? <ChevronDown className="w-3.5 h-3.5 mr-1 shrink-0" /> : <ChevronRight className="w-3.5 h-3.5 mr-1 shrink-0" />
        )}
        {isFile ? (
          <File className={`w-3.5 h-3.5 mr-2 shrink-0 ${activeFile === item.path ? 'text-blue-500' : 'text-neutral-400'}`} />
        ) : (
          <Folder className="w-3.5 h-3.5 mr-2 shrink-0 text-blue-400 fill-blue-400" />
        )}
        <span className="truncate text-xs font-medium" title={item.name}>{item.name}</span>
      </button>

      {/* Recursive render for children */}
      {!isFile && isExpanded && children.length > 0 && (
        <div>
          {children.map(child => (
            <TreeItem 
              key={child.path}
              item={child}
              depth={depth + 1}
              expandedDirs={expandedDirs}
              loadingDirs={loadingDirs}
              activeFile={activeFile}
              onFileClick={onFileClick}
              onFolderToggle={onFolderToggle}
              treeData={treeData}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default TreeItem;
