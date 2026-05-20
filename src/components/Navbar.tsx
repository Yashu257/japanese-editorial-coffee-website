import { Language } from '../App';

interface NavbarProps {
  language: Language;
  onToggleLanguage: () => void;
}

export default function Navbar({ language, onToggleLanguage }: NavbarProps) {
  const text = {
    ja: {
      logo: 'US COFFEE',
      subtitle: '私たちのコーヒー'
    },
    en: {
      logo: 'US COFFEE',
      subtitle: 'Our Coffee'
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-[#f5f1eb]/80 backdrop-blur-md border-b border-[#d4c5b0]/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-4 flex items-center justify-between">
        <div className="flex items-baseline gap-3">
          <h1 className="text-2xl font-serif font-semibold tracking-tight text-[#3d3026]">
            {text[language].logo}
          </h1>
          <span className="text-xs font-light text-[#6b5d4f] tracking-wider">
            {text[language].subtitle}
          </span>
        </div>
        
        <button
          onClick={onToggleLanguage}
          className="group flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 hover:bg-white/80 transition-all duration-500 border border-[#d4c5b0]/30 hover:border-[#d4c5b0]/60"
          aria-label="Toggle Language"
        >
          <svg 
            className="w-4 h-4 text-[#6b5d4f] group-hover:text-[#3d3026] transition-colors duration-300" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={1.5} 
              d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" 
            />
          </svg>
          <span className="text-xs font-medium text-[#3d3026] tracking-wide">
            {language === 'ja' ? 'EN' : 'JA'}
          </span>
        </button>
      </div>
    </nav>
  );
}
