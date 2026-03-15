import LanguageSelector from './components/LanguageSelector';

export default async function Home() {
  const res = await fetch('https://raw.githubusercontent.com/kamranahmedse/githunt/master/src/components/filters/language-filter/languages.json');
  const languages = await res.json();

  return (
    <div className="min-h-screen bg-[#d3d5d7] flex flex-col items-center justify-center sm:p-8">
      <div className="w-full max-w-[1400px] h-screen sm:h-[800px] bg-white sm:rounded-md shadow-2xl flex flex-col md:flex-row overflow-hidden relative">
        
        {/* Left Side: Mockup Content Architecture */}
        <div className="w-full md:w-1/2 p-10 sm:p-16 md:p-24 flex flex-col justify-center relative z-10 bg-white">
          
          {/* Top Left Logo Header */}
          <div className="absolute top-0 left-0 sm:left-12">
            <div className="bg-[#1b222a] w-14 h-24 flex items-center justify-center">
              <svg fill="white" viewBox="0 0 24 24" className="w-8 h-8">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </div>
          </div>

          {/* Typography Details */}
          <div className="mt-16 sm:mt-8">
            <h2 className="text-xl md:text-2xl font-light text-neutral-800 tracking-[0.2em] mb-2 uppercase">
              Search
            </h2>
            {/* Custom font-like display block exactly matching formatting */}
            <h1 className="text-[3rem] sm:text-[4rem] md:text-[4.3rem] lg:text-[4.3rem] xl:text-[4.3rem] font-bold text-neutral-900 uppercase leading-[1] tracking-tighter mb-8 whitespace-nowrap">
              Repositories
            </h1>
            
            <p className="text-neutral-600 font-medium max-w-sm mb-12 text-sm leading-relaxed">
              Search for a repo based on language. Discover the most trending open-source projects seamlessly across the community.
            </p>

            {/* Language Selector functionally replaces 'Read More' in the same inline style */}
            <LanguageSelector languages={languages} />
          </div>

        </div>

        {/* Right Side: GitHub Image covering the section */}
        <div className="w-full md:w-1/2 bg-[#eaebec] flex items-center justify-center p-12 relative overflow-hidden min-h-[300px]">
           
           {/* Angled highlight abstract shapes matching UI mockups sleek aesthetic */}
           <div className="absolute bottom-[-10%] left-[-10%] w-[120%] h-[50%] bg-gradient-to-t from-black/5 to-transparent rotate-12 transform origin-bottom-left"></div>
           
           <img 
            src="/github.png"
            alt="GitHub Logo"
            className="w-[85%] h-auto max-w-[500px] z-10 drop-shadow-2xl opacity-90 transition-transform duration-1000 hover:scale-105" 
           />
        </div>

      </div>
    </div>
  );
}
