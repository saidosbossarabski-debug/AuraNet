
import React from 'react';
import { Post } from '../types';
import PostItem from './PostItem';
import { Sparkles, Plus } from 'lucide-react';

interface FeedProps {
  posts: Post[];
  onLike: (id: string) => void;
  onDislike: (id: string) => void;
  onAddComment: (id: string, text: string) => void;
}

const Feed: React.FC<FeedProps> = ({ posts, onLike, onDislike, onAddComment }) => {
  return (
    <div className="flex flex-col gap-4 px-6">
      {/* Stories / Vibes */}
      <div className="flex gap-5 py-6 overflow-x-auto no-scrollbar -mx-6 px-6">
        <div className="flex flex-col items-center gap-2.5 shrink-0">
          <div className="w-[4.8rem] h-[4.8rem] rounded-[2rem] bg-indigo-50 border-2 border-dashed border-indigo-200 flex items-center justify-center text-indigo-400 relative">
            <Plus className="w-6 h-6" />
            <div className="absolute -bottom-1 -right-1 bg-white p-1 rounded-full shadow-sm border border-slate-50">
              <Sparkles className="w-3 h-3" />
            </div>
          </div>
          <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Твой Вайб</span>
        </div>
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex flex-col items-center gap-2.5 shrink-0">
            <div className="w-[4.8rem] h-[4.8rem] rounded-[2.1rem] p-[3px] bg-gradient-to-tr from-indigo-300 to-purple-400">
              <div className="w-full h-full rounded-[1.8rem] border-2 border-white overflow-hidden shadow-sm">
                <img src={`https://picsum.photos/id/${i + 70}/200/200`} alt="vibe" className="w-full h-full object-cover" />
              </div>
            </div>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">Aura_{i}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-col pb-10">
        {posts.map((post, index) => (
          <PostItem 
            key={post.id} 
            post={post} 
            onLike={() => onLike(post.id)} 
            onDislike={() => onDislike(post.id)}
            onAddComment={(text) => onAddComment(post.id, text)}
            index={index}
          />
        ))}
      </div>
    </div>
  );
};

export default Feed;
