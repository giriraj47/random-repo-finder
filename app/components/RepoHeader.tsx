import React from 'react';
import { Star, GitFork, ExternalLink, RefreshCw } from 'lucide-react';
import { GitHubRepository } from '../../types/github';

interface RepoHeaderProps {
  repo: GitHubRepository;
  isLoading: boolean;
}

/**
 * Header component for the repository dashboard
 */
const RepoHeader: React.FC<RepoHeaderProps> = ({ repo, isLoading }) => {
  if (!repo) return null;

  return (
    <div className="w-full bg-white rounded-xl shadow-sm border border-neutral-200 overflow-hidden shrink-0">
      <div className="p-6 md:p-8 flex flex-col">
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-4">
          <img 
            src={repo.owner.avatar_url} 
            alt={`${repo.owner.login} avatar`}
            className="w-14 h-14 md:w-16 md:h-16 rounded-full border border-neutral-200 shrink-0"
          />
          <div className="flex flex-col min-w-0">
            <span className="text-[10px] font-bold tracking-widest uppercase text-neutral-400 mb-1">
              {repo.owner.login}
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-neutral-900 tracking-tight leading-tight truncate pb-2" title={repo.name}>
              {repo.name}
            </h2>
          </div>
          {isLoading && (
            <div className="ml-4 flex items-center text-blue-500 animate-pulse text-[10px] uppercase font-bold tracking-widest">
              <RefreshCw className="w-3 h-3 mr-1.5 animate-spin" />
              Syncing...
            </div>
          )}
        </div>

        <p className="text-neutral-600 text-sm md:text-base font-medium mb-6 leading-relaxed line-clamp-2">
          {repo.description || "No description provided for this repository."}
        </p>

        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center text-yellow-500">
            <Star className="w-5 h-5 mr-1.5" fill="currentColor" />
            <span className="text-lg font-extrabold text-neutral-900">{repo.stargazers_count.toLocaleString()}</span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 ml-2">Stars</span>
          </div>
          <div className="flex items-center text-neutral-600">
            <GitFork className="w-5 h-5 mr-1.5" />
            <span className="text-lg font-extrabold text-neutral-900">{repo.forks_count.toLocaleString()}</span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 ml-2">Forks</span>
          </div>
          <a 
            href={repo.html_url} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="ml-auto bg-neutral-900 hover:bg-neutral-800 text-white font-bold uppercase tracking-wider text-[10px] px-5 py-2.5 rounded shadow-md transition-all flex items-center gap-2"
          >
            <span>Open Github</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default RepoHeader;
