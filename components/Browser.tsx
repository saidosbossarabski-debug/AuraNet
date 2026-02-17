
import React, { useState } from 'react';
import { Search, ChevronLeft, ChevronRight, RotateCcw, Home } from 'lucide-react';

const Browser: React.FC = () => {
  const [url, setUrl] = useState('https://www.google.com/search?igu=1');
  const [inputUrl, setInputUrl] = useState('https://www.google.com');
  const [history, setHistory] = useState<string[]>(['https://www.google.com/search?igu=1']);
  
  const handleGo = (e: React.FormEvent) => {
    e.preventDefault();
    let target = inputUrl;
    if (!target.startsWith('http')) {
      target = `https://${target}`;
    }
    // Note: many sites block iframes, google search with igu=1 is a common workaround for demos
    const finalUrl = target.includes('google.com') && !target.includes('igu=1') 
      ? `https://www.google.com/search?q=${encodeURIComponent(target)}&igu=1` 
      : target;
      
    setUrl(finalUrl);
    setHistory(prev => [...prev, finalUrl]);
  };

  const goHome = () => {
    setUrl('https://www.google.com/search?igu=1');
    setInputUrl('https://www.google.com');
  };

  return (
    <div className="flex flex-col h-full bg-white animate-in fade-in duration-500">
      {/* Browser UI */}
      <div className="p-3 bg-gray-100 border-b border-gray-200 flex flex-col gap-2">
        <div className="flex items-center gap-4 text-gray-600">
          <button onClick={() => history.length > 1 && setUrl(history[history.length - 2])} className="hover:text-black">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button className="hover:text-black">
            <ChevronRight className="w-5 h-5" />
          </button>
          <button onClick={() => setUrl(prev => prev + '')} className="hover:text-black">
            <RotateCcw className="w-4 h-4" />
          </button>
          <button onClick={goHome} className="hover:text-black">
            <Home className="w-4 h-4" />
          </button>
          
          <form onSubmit={handleGo} className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
            <input 
              type="text" 
              value={inputUrl}
              onChange={(e) => setInputUrl(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-full py-1.5 pl-9 pr-4 text-xs outline-none focus:ring-1 focus:ring-purple-500"
              placeholder="Search or enter URL..."
            />
          </form>
        </div>
      </div>

      {/* Browser Content */}
      <div className="flex-1 relative bg-gray-50 overflow-hidden">
        <iframe 
          src={url} 
          title="AuraBrowser Content" 
          className="w-full h-full border-none"
          sandbox="allow-forms allow-scripts allow-same-origin allow-popups"
        />
        <div className="absolute top-2 right-2 px-2 py-1 bg-purple-600 text-white text-[10px] font-bold rounded-md shadow-md opacity-80 pointer-events-none">
          Aura Safe Browse
        </div>
      </div>
      
      {/* Disclaimer for iframe limitations */}
      <div className="p-2 bg-purple-50 text-[10px] text-purple-800 text-center italic">
        Some websites may not load due to security policies (X-Frame-Options).
      </div>
    </div>
  );
};

export default Browser;
