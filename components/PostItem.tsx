
import React, { useState } from 'react';
import { Heart, HeartCrack, MessageCircle, Send, MoreHorizontal, User } from 'lucide-react';
import { Post } from '../types';

interface PostItemProps {
  post: Post;
  onLike: () => void;
  onDislike: () => void;
  onAddComment: (text: string) => void;
  index?: number;
}

const PostItem: React.FC<PostItemProps> = ({ post, onLike, onDislike, onAddComment, index }) => {
  const [commentText, setCommentText] = useState('');
  const [showComments, setShowComments] = useState(false);

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentText.trim()) {
      onAddComment(commentText);
      setCommentText('');
    }
  };

  return (
    <div className={`aura-card flex flex-col overflow-hidden relative mb-4 ${index && index % 2 !== 0 ? 'mt-2' : ''}`}>
      
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl p-0.5 bg-gradient-to-tr from-indigo-500/20 to-purple-500/20">
             <img src={post.userAvatar} alt={post.username} className="w-full h-full rounded-[0.9rem] object-cover" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-sm text-slate-800 tracking-tight">{post.username}</span>
            <span className="text-[9px] font-bold text-slate-300 uppercase tracking-widest">
               {post.isBusiness ? 'Verified Aura' : 'Explorer'}
            </span>
          </div>
        </div>
        <button className="text-slate-300 hover:text-slate-600 transition-colors p-2">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      <div className="relative aspect-square mx-3 rounded-[2.5rem] overflow-hidden group shadow-sm">
        <img 
          src={post.imageUrl} 
          alt="Content" 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          onDoubleClick={onLike}
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
        
        <div className="absolute bottom-6 left-0 right-0 px-6 flex items-center justify-between translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
          <div className="flex items-center gap-2">
            <button 
              onClick={onLike}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full backdrop-blur-xl border transition-all active:scale-125 ${post.isLiked ? 'bg-rose-500 border-rose-400 text-white shadow-lg shadow-rose-200' : 'bg-white/90 border-white/50 text-slate-800'}`}
            >
              <Heart className={`w-4 h-4 ${post.isLiked ? 'fill-white' : ''}`} />
              <span className="text-[10px] font-black">{post.likes}</span>
            </button>
            <button 
              onClick={onDislike}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full backdrop-blur-xl border transition-all active:scale-125 ${post.isDisliked ? 'bg-slate-900 border-slate-700 text-white shadow-lg shadow-slate-200' : 'bg-white/90 border-white/50 text-slate-800'}`}
            >
              <HeartCrack className={`w-4 h-4 ${post.isDisliked ? 'fill-white' : ''}`} />
              <span className="text-[10px] font-black">{post.dislikes}</span>
            </button>
          </div>
          
          <button 
            onClick={() => setShowComments(!showComments)}
            className="p-3.5 bg-white text-indigo-600 rounded-full shadow-xl border border-indigo-50 active:scale-95 transition-all"
          >
            <MessageCircle className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="p-7">
        <p className="text-sm text-slate-600 leading-relaxed font-medium">
          <span className="font-extrabold text-slate-900 mr-2">{post.username}</span>
          {post.caption}
        </p>

        {showComments && (
          <div className="mt-8 space-y-5 animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="max-h-40 overflow-y-auto no-scrollbar space-y-4">
              {post.comments.map(comment => (
                <div key={comment.id} className="flex gap-3 items-start">
                  <div className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-black text-slate-400">
                    {comment.username[0].toUpperCase()}
                  </div>
                  <div className="flex-1 bg-slate-50 p-3 rounded-2xl rounded-tl-none">
                    <span className="font-bold text-[11px] text-slate-900 block mb-0.5">{comment.username}</span>
                    <span className="text-xs text-slate-600">{comment.text}</span>
                  </div>
                </div>
              ))}
            </div>
            
            <form onSubmit={handleSubmitComment} className="flex gap-3 items-center">
              <input 
                type="text" 
                placeholder="Напишите доброе слово..." 
                className="flex-1 bg-slate-50 border border-slate-100 rounded-full px-5 py-3 text-xs text-slate-900 outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-200 transition-all"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
              />
              <button className="text-indigo-500 p-2 hover:bg-indigo-50 rounded-full transition-colors">
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        )}

        <div className="mt-8 pt-5 border-t border-slate-50 flex items-center justify-between">
          <span className="text-[9px] font-black text-slate-300 uppercase tracking-[0.2em]">
            {new Date(post.timestamp).toLocaleDateString('ru-RU', { month: 'long', day: 'numeric' })}
          </span>
          <div className="flex -space-x-2.5">
            {[1, 2, 3].map(i => (
              <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-slate-100 shadow-sm flex items-center justify-center overflow-hidden">
                 <img src={`https://picsum.photos/id/${i+20}/50/50`} alt="" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostItem;
