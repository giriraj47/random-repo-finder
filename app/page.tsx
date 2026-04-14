import LanguageSelector from './components/LanguageSelector';
import Link from 'next/link';
import { Sparkles, Bookmark } from 'lucide-react';

export default async function Home() {
  const res = await fetch('https://raw.githubusercontent.com/kamranahmedse/githunt/master/src/components/filters/language-filter/languages.json');
  const languages = await res.json();

  return (
    <div className="min-h-screen bg-white flex flex-col items-center">
      {/* Top Navigation */}
      <header className="w-full py-10 px-10 flex justify-between items-center max-w-7xl mx-auto relative z-50">
        <Link href="/" className="text-[#4f46e5] font-bold text-2xl tracking-tight">RepoCurator</Link>
        <Link 
          href="/saved-repos" 
          className="flex items-center space-x-2 text-[#64748b] hover:text-[#4f46e5] font-semibold text-sm transition-colors border border-transparent hover:border-[#e0e4ff] hover:bg-[#f0f2ff]/50 px-4 py-2 rounded-lg"
        >
          <Bookmark className="w-4 h-4" />
          <span>Saved Repos</span>
        </Link>
      </header>

      <main className="flex-grow w-full flex flex-col items-center justify-center -mt-24 lg:-mt-32">
        <div className="relative w-full max-w-6xl px-6 flex flex-col items-center text-center">
          
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-[#f0f2ff] px-4 py-1.5 rounded-full mb-8 border border-[#e0e4ff] shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#4f46e5] fill-[#4f46e5]/20" />
            <span className="text-[#4f46e5] text-[10px] font-bold uppercase tracking-[0.2em]">Introducing the Digital Curator</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-7xl font-bold text-[#1e293b] leading-[1.05] mb-6 tracking-[-0.03em] max-w-5xl px-4">
            Discover repositories that <br className="hidden md:block" /> 
            <span className="italic text-[#4f46e5] font-serif">inspire</span> your next build.
          </h1>

          {/* Subtitle */}
          <p className="text-[#64748b] text-base md:text-lg max-w-xl mb-10 font-medium">
            The editorial discovery experience for modern developers. Search precisely or let serendipity find your next stack.
          </p>

          {/* Search Component (Integration of LanguageSelector) */}
          <LanguageSelector languages={languages} />

          {/* Popular Tags */}
          <div className="mt-12 flex items-center space-x-4 text-sm text-[#94a3b8] font-medium">
            <span className="text-[#64748b]">Popular:</span>
            <button className="hover:text-[#4f46e5] transition-colors">machine-learning</button>
            <button className="hover:text-[#4f46e5] transition-colors">rust-cli</button>
            <button className="hover:text-[#4f46e5] transition-colors">nextjs-templates</button>
          </div>
        </div>
      </main>

      {/* Decorative Gradients */}
      <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#f0f2ff] rounded-full blur-[100px] opacity-60"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#eff6ff] rounded-full blur-[100px] opacity-60"></div>
      </div>
    </div>
  );
}
