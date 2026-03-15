'use client';
import { useState, useMemo, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function LanguageSelector({ languages }) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(languages.length > 0 ? (languages.find(l => l.value === 'javascript')?.value || languages[0].value) : '');
  const router = useRouter();
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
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

  const handleSelect = (val) => {
    setSelected(val);
    setIsOpen(false);
    setSearch('');
  };

  const selectedTitle = useMemo(() => {
    return languages.find(l => l.value === selected)?.title || selected;
  }, [selected, languages]);

  return (
    <div className="w-full max-w-sm flex flex-col space-y-12 mt-4" ref={dropdownRef}>
      <div className="relative w-full">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full bg-white border border-neutral-300 rounded-md shadow-sm text-left px-4 py-3.5 text-neutral-900 font-medium text-base flex justify-between items-center transition-all hover:border-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
        >
          <span className="truncate pr-4">{selectedTitle || "Select a Language"}</span>
          <svg className={`shrink-0 w-5 h-5 text-neutral-500 transition-transform duration-300 ${isOpen ? 'rotate-180 text-neutral-900' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {isOpen && (
          <div className="absolute z-20 w-full mt-2 bg-white border border-neutral-200 rounded-md shadow-2xl overflow-hidden">
            <div className="p-2 border-b border-neutral-100 bg-neutral-50 relative">
              <input
                type="text"
                className="w-full bg-white border border-neutral-300 rounded py-2 px-3 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 transition-all font-medium"
                placeholder="Search languages..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onClick={(e) => e.stopPropagation()}
              />
            </div>
            
            <div className="max-h-56 overflow-y-auto w-full custom-scrollbar bg-white">
              {filteredLanguages.length === 0 ? (
                <div className="px-4 py-6 text-center text-neutral-500 text-sm">
                  No languages found
                </div>
              ) : (
                <ul className="py-1">
                  {filteredLanguages.map((lang, index) => (
                    <li key={`${lang.title}-${index}`}>
                      <button
                        className={`w-full text-left px-4 py-2.5 text-sm transition-colors uppercase tracking-wider font-semibold ${
                          selected === lang.value 
                            ? 'bg-neutral-900 text-white' 
                            : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900'
                        }`}
                        onClick={() => handleSelect(lang.value)}
                      >
                        {lang.title}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </div>

      <button 
        onClick={() => router.push(`/result?language=${encodeURIComponent(selected)}`)}
        className="self-start bg-neutral-900 hover:bg-neutral-800 text-white px-8 py-4 rounded-md font-bold flex items-center space-x-3 group transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
      >
        <span className="uppercase tracking-[0.2em] text-sm">Discover Repositories</span>
        <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </button>
    </div>
  );
}
