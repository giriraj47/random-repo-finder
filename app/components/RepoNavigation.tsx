import React from 'react';
import Link from 'next/link';
import { Loader2 } from 'lucide-react';

interface RepoNavigationProps {
  onNextClick: () => void;
  isFetching: boolean;
  language: string;
}

/**
 * Navigation buttons for cycling repositories and changing filters
 */
const RepoNavigation: React.FC<RepoNavigationProps> = ({ onNextClick, isFetching, language }) => {
  return (
    <div className="flex items-center justify-center gap-4 pt-2 shrink-0">
      <button 
        onClick={onNextClick}
        disabled={isFetching}
        className="bg-white border-4 border-black text-black px-6 py-3 font-bold tracking-widest uppercase text-xs shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-[4px] active:translate-x-[4px] active:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)] transition-all min-w-[180px] text-center disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isFetching && <Loader2 className="w-4 h-4 animate-spin" />}
        Next Repo
      </button>

      <Link 
        href="/"
        className="bg-white border-4 border-black text-black px-6 py-3 font-bold tracking-widest uppercase text-xs shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-[4px] active:translate-x-[4px] active:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)] transition-all min-w-[180px] text-center"
      >
        Change Language
      </Link>
    </div>
  );
};

export default RepoNavigation;
