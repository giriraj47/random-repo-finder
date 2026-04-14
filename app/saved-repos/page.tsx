'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Bookmark, ArrowLeft, Heart, Star, GitFork, ExternalLink, Trash2 } from 'lucide-react';
import { GitHubRepository } from '../../types/github';

export default function SavedRepos() {
  const [savedRepos, setSavedRepos] = useState<GitHubRepository[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('saved-repos');
    if (saved) {
      setSavedRepos(JSON.parse(saved));
    }
    setIsLoaded(true);
  }, []);

  const removeRepo = (id: number) => {
    const updated = savedRepos.filter(repo => repo.id !== id);
    setSavedRepos(updated);
    localStorage.setItem('saved-repos', JSON.stringify(updated));
  };

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col items-center">
      {/* Top Navigation */}
      <header className="w-full py-10 px-10 flex justify-between items-center max-w-7xl mx-auto relative z-50">
        <Link href="/" className="text-[#4f46e5] font-bold text-2xl tracking-tight">RepoCurator</Link>
        <Link 
          href="/" 
          className="flex items-center space-x-2 text-[#64748b] hover:text-black font-semibold text-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </header>

      <main className="flex-grow w-full max-w-6xl px-6 py-12 flex flex-col">
        <div className="w-full text-center space-y-6 mb-16">
          <div className="inline-flex items-center justify-center bg-[#f0f2ff] p-4 rounded-3xl mb-4">
            <Bookmark className="w-10 h-10 text-[#4f46e5]" fill="#4f46e5" />
          </div>
          
          <h1 className="text-4xl md:text-5xl font-extrabold text-neutral-900 tracking-tight">
            Your Curated Collection
          </h1>
          
          <p className="text-neutral-500 text-lg max-w-2xl mx-auto">
            A sanctuary for the repositories that caught your eye. Build your library of inspiration one click at a time.
          </p>
        </div>

        {savedRepos.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
            {savedRepos.map((repo) => (
              <div key={repo.id} className="bg-white rounded-2xl border border-neutral-200 p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col h-full group">
                <div className="flex items-center space-x-4 mb-4">
                  <img src={repo.owner.avatar_url} alt={repo.owner.login} className="w-10 h-10 rounded-full border border-neutral-100" />
                  <div className="flex flex-col min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 truncate">{repo.owner.login}</span>
                    <h3 className="text-lg font-bold text-neutral-900 truncate" title={repo.name}>{repo.name}</h3>
                  </div>
                </div>
                
                <p className="text-neutral-600 text-sm mb-6 flex-grow line-clamp-2">
                  {repo.description || "No description provided."}
                </p>

                <div className="flex items-center space-x-4 mb-6">
                  <div className="flex items-center text-yellow-500 text-xs font-bold">
                    <Star className="w-4 h-4 mr-1" fill="currentColor" />
                    {repo.stargazers_count.toLocaleString()}
                  </div>
                  <div className="flex items-center text-neutral-400 text-xs font-bold">
                    <GitFork className="w-4 h-4 mr-1" />
                    {repo.forks_count.toLocaleString()}
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-auto">
                  <a 
                    href={repo.html_url} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex-grow bg-neutral-900 hover:bg-black text-white text-[10px] font-bold uppercase tracking-widest py-3 rounded-xl flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>View on Github</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <button 
                    onClick={() => removeRepo(repo.id)}
                    className="p-3 text-neutral-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                    title="Remove from saved"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white p-12 rounded-3xl border border-neutral-200 shadow-xl shadow-[#4f46e5]/5 text-center max-w-2xl mx-auto w-full">
            <Heart className="w-12 h-12 text-[#4f46e5]/30 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-neutral-800 mb-2">No Saved Repositories Yet</h2>
            <p className="text-neutral-500 mb-8 font-medium">Start your discovery journey and save repositories you want to revisit later.</p>
            <Link 
              href="/" 
              className="bg-[#4f46e5] hover:bg-[#3f38c3] text-white px-8 py-3.5 rounded-xl font-bold transition-all shadow-lg shadow-[#4f46e5]/20 inline-block"
            >
              Start Discovering
            </Link>
          </div>
        )}
      </main>

      {/* Decorative Gradients */}
      <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#f0f2ff] rounded-full blur-[100px] opacity-60"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#eff6ff] rounded-full blur-[100px] opacity-60"></div>
      </div>
    </div>
  );
}
