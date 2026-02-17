
import React from 'react';
import { Search } from 'lucide-react';

const SearchPage: React.FC = () => {
  return (
    <div className="flex flex-col animate-in fade-in duration-500">
      <div className="p-4 sticky top-0 bg-white/80 backdrop-blur-md z-10">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search enthusiasts and tags..." 
            className="w-full bg-gray-100 border-none rounded-xl py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-gray-200 transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-0.5">
        {[...Array(21)].map((_, i) => (
          <div key={i} className={`relative aspect-square bg-gray-100 overflow-hidden ${i % 7 === 1 ? 'row-span-2 col-span-2' : ''}`}>
            <img 
              src={`https://picsum.photos/id/${i + 100}/600/600`} 
              alt="Explore" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchPage;
