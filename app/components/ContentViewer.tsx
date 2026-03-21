import React from 'react';
import ReactMarkdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { File, X, RefreshCw, Loader2 } from 'lucide-react';
import { getFileLanguage, transformAssetUri } from '../../utils/githubUtils';
import { GitHubRepository } from '../../types/github';

interface ContentViewerProps {
  repo: GitHubRepository;
  activeFile: string | null;
  fileContent: string | null;
  readmeContent: string | null;
  isLoading: boolean;
  isFileLoading: boolean;
  onCloseFile: () => void;
}

/**
 * Main content display component for README or File contents
 */
const ContentViewer: React.FC<ContentViewerProps> = ({ 
  repo, 
  activeFile, 
  fileContent, 
  readmeContent, 
  isLoading, 
  isFileLoading, 
  onCloseFile 
}) => {
  const fileName = activeFile ? activeFile.split('/').pop() : 'README.md';
  const language = activeFile ? getFileLanguage(activeFile) : 'markdown';

  return (
    <div className="w-full lg:w-2/3 bg-white rounded-xl shadow-sm border border-neutral-200 flex flex-col h-full relative">
      {/* Header */}
      <div className="bg-neutral-100 border-b border-neutral-200 py-2.5 px-4 font-bold text-xs tracking-wider uppercase text-neutral-700 flex items-center justify-between shrink-0">
        <div className="flex items-center">
          <File className="w-3.5 h-3.5 mr-1.5" />
          {fileName}
        </div>
        {activeFile && (
          <button 
            onClick={onCloseFile}
            className="hover:bg-neutral-200 p-1 rounded transition-colors"
            title="Close and show README"
          >
            <X className="w-4 h-4 text-neutral-500" />
          </button>
        )}
      </div>

      {/* Body */}
      <div className="overflow-y-auto p-4 md:p-6 custom-scrollbar h-full bg-white">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-full space-y-3 text-neutral-400">
            <RefreshCw className="w-8 h-8 animate-spin" />
            <span className="text-xs uppercase font-bold tracking-widest">Fetching...</span>
          </div>
        ) : activeFile ? (
          <div className="relative h-full">
            {isFileLoading ? (
              <div className="flex items-center justify-center h-full">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
              </div>
            ) : (
              <SyntaxHighlighter
                language={language}
                style={vscDarkPlus as any}
                customStyle={{
                  margin: 0,
                  padding: '1rem',
                  borderRadius: '0.5rem',
                  fontSize: '13px',
                  backgroundColor: '#1e1e1e',
                  minHeight: '100%'
                }}
                wrapLines={true}
              >
                {fileContent || ''}
              </SyntaxHighlighter>
            )}
          </div>
        ) : readmeContent ? (
          <article className="prose prose-sm max-w-none text-neutral-800 break-words [&>h1]:text-xl [&>h1]:font-bold [&>h1]:mb-3 [&>h2]:text-lg [&>h2]:font-bold [&>h2]:mt-4 [&>h2]:mb-2 [&>p]:mb-3 [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:mb-3 [&>pre]:bg-neutral-100 [&>pre]:p-3 [&>pre]:rounded [&>pre]:overflow-x-auto [&_code]:bg-neutral-100 [&_code]:px-1 [&_code]:py-0.5 [&_code]:rounded text-[13px] leading-relaxed">
            <ReactMarkdown 
              remarkPlugins={[remarkGfm]} 
              rehypePlugins={[rehypeRaw]}
              urlTransform={(uri) => transformAssetUri(uri, repo)}
            >
              {readmeContent}
            </ReactMarkdown>
          </article>
        ) : (
          <div className="flex items-center justify-center h-full text-neutral-400 italic text-sm">
            No README found for this repository.
          </div>
        )}
      </div>
    </div>
  );
};

export default ContentViewer;
