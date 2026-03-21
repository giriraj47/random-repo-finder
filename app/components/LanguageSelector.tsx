'use client';

import { useState, useMemo, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import LoadingPage from './LoadingPage';
import { Search, Dices, ChevronDown } from 'lucide-react';

interface Language {
  title: string;
  value: string;
}

interface LanguageSelectorProps {
  languages: Language[];
}

export default function LanguageSelector({ languages }: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [textSearch, setTextSearch] = useState('');
  const [selected, setSelected] = useState(languages.length > 0 ? (languages.find(l => l.value === 'javascript')?.value || languages[0].value) : '');
  const [isNavigating, setIsNavigating] = useState(false);
  const router = useRouter();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredLanguages = useMemo(() => {
    if (!search) return languages;
    return languages.filter(lang => 
      lang.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [languages, search]);

  const handleSelect = (val: string) => {
    setSelected(val);
    setIsOpen(false);
    setSearch('');
  };

  const selectedTitle = useMemo(() => {
    return languages.find(l => l.value === selected)?.title || selected;
  }, [selected, languages]);

  const handleNavigate = (lang?: string) => {
    setIsNavigating(true);
    router.push(`/result?language=${encodeURIComponent(lang || selected)}&q=${encodeURIComponent(textSearch)}`);
  };

  const handleSurpriseMe = () => {
    const randomLang = languages[Math.floor(Math.random() * languages.length)].value;
    handleNavigate(randomLang);
  };

  if (isNavigating) {
    return <LoadingPage />;
  }

  return (
    <div className="w-full max-w-4xl bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#f1f5f9] p-2 flex items-center space-x-2">
      
      {/* Search Input Section */}
      <div className="flex-grow flex items-center pl-4 pr-1 relative">
        <Search className="w-5 h-5 text-[#94a3b8] mr-3 shrink-0" />
        <input 
          type="text"
          placeholder="Search by name, topic, or technology.."
          className="w-full bg-transparent border-none focus:ring-0 text-[#1e293b] placeholder-[#94a3b8] font-medium"
          value={textSearch}
          onChange={(e) => setTextSearch(e.target.value)}
        />
        <button 
          onClick={() => handleNavigate()}
          className="bg-[#1e293b] hover:bg-black text-white px-5 py-2.5 rounded-2xl text-sm font-bold transition-all ml-2"
        >
          Search
        </button>
      </div>

      {/* Separator */}
      <div className="h-10 w-px bg-[#f1f5f9]"></div>

      {/* Language Dropdown Section */}
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center space-x-2 px-6 py-3 hover:bg-[#f8fafc] rounded-2xl transition-all"
        >
          <span className="text-[#1e293b] font-bold text-sm min-w-[80px] text-left">{selectedTitle}</span>
          <ChevronDown className={`w-4 h-4 text-[#64748b] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        {isOpen && (
          <div className="absolute z-20 top-full right-0 mt-2 w-64 bg-white border border-[#f1f5f9] rounded-2xl shadow-2xl overflow-hidden py-2 animate-in fade-in slide-in-from-top-2 duration-200">
             <div className="px-3 pb-2">
                <input 
                  type="text"
                  placeholder="Filter languages..."
                  className="w-full text-xs font-medium bg-[#f8fafc] border-none rounded-xl focus:ring-[#4f46e5]/20 px-3 py-2"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                />
             </div>
             <div className="max-h-64 overflow-y-auto w-full custom-scrollbar">
                {filteredLanguages.map((lang, index) => (
                  <button
                    key={`${lang.value}-${index}`}
                    onClick={() => handleSelect(lang.value)}
                    className={`w-full text-left px-5 py-2.5 text-sm transition-colors font-semibold ${
                      selected === lang.value 
                        ? 'bg-[#f0f2ff] text-[#4f46e5]' 
                        : 'text-[#64748b] hover:bg-[#f8fafc] hover:text-[#1e293b]'
                    }`}
                  >
                    {lang.title}
                  </button>
                ))}
             </div>
          </div>
        )}
      </div>

      {/* Surprise Me Button */}
      <button 
        onClick={handleSurpriseMe}
        className="bg-[#4f46e5] hover:bg-[#4338ca] text-white px-6 py-3 rounded-2xl font-bold flex items-center space-x-2 shadow-[0_4px_14px_rgba(79,70,229,0.3)] transition-all hover:scale-105 active:scale-95"
      >
        <Dices className="w-5 h-5" />
        <span className="text-sm">Surprise Me</span>
      </button>

    </div>
  );
}
