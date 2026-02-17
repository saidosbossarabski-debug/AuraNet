
import React, { useState } from 'react';
import { Settings, Grid, Edit3, ShoppingBag, BadgeCheck, PlusCircle, UserCircle, ChevronRight } from 'lucide-react';
import { User, Post, View } from '../types';

interface ProfileProps {
  user: User;
  posts: Post[];
  setView: (v: View) => void;
  users: User[];
  onSwitchAccount: (index: number) => void;
  onAddAccount: () => void;
}

const Profile: React.FC<ProfileProps> = ({ user, posts, setView, users, onSwitchAccount, onAddAccount }) => {
  const [showSwitch, setShowSwitch] = useState(false);

  return (
    <div className="flex flex-col px-6 animate-in fade-in duration-700">
      <div className="relative pt-10 pb-6">
        <div className="flex flex-col items-center gap-6">
          <div className="relative group">
            <div className={`w-32 h-32 rounded-[3rem] p-1 bg-gradient-to-tr ${user.accountType === 'business' ? 'from-purple-500 to-pink-500' : 'from-indigo-600 to-purple-600'} shadow-xl`}>
              <div className="w-full h-full rounded-[2.8rem] border-4 border-white overflow-hidden">
                <img src={user.avatar} alt={user.username} className="w-full h-full object-cover" />
              </div>
            </div>
            {user.accountType === 'business' && (
              <div className="absolute -top-2 -right-2 bg-indigo-600 p-2 rounded-full border-4 border-white shadow-lg">
                <BadgeCheck className="w-5 h-5 text-white" />
              </div>
            )}
            <button className="absolute -bottom-2 -right-2 bg-white p-2.5 rounded-2xl shadow-lg text-slate-400 border border-slate-100 active:scale-95 transition-all">
              <Edit3 className="w-4 h-4" />
            </button>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center gap-2">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">{user.username}</h2>
              {user.accountType === 'business' && <span className="bg-purple-100 text-purple-600 text-[8px] font-black uppercase px-2 py-0.5 rounded-full">Бизнес</span>}
            </div>
            <p className="text-sm text-slate-500 mt-2 leading-relaxed px-4 italic">
              "{user.bio}"
            </p>
          </div>

          <div className="flex flex-col gap-3 w-full">
            <div className="flex gap-3">
              {user.accountType === 'business' && (
                <button 
                  onClick={() => setView('catalog')}
                  className="flex-1 bg-white border border-slate-100 p-4 rounded-3xl text-slate-900 font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-3 shadow-sm active:scale-95 transition-all"
                >
                  <ShoppingBag className="w-4 h-4 text-purple-600" />
                  Витрина
                </button>
              )}
              <button 
                onClick={() => setShowSwitch(!showSwitch)}
                className="flex-1 bg-white border border-slate-100 p-4 rounded-3xl text-indigo-600 font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-3 shadow-sm active:scale-95 transition-all"
              >
                <UserCircle className="w-4 h-4" />
                Аккаунты
              </button>
            </div>

            {showSwitch && (
              <div className="bg-white rounded-[2rem] border border-slate-100 p-2 space-y-1 animate-in slide-in-from-top-4 duration-300 shadow-xl">
                {users.map((u, i) => (
                  <button 
                    key={u.id}
                    onClick={() => { onSwitchAccount(i); setShowSwitch(false); }}
                    className={`w-full flex items-center gap-3 p-3 rounded-2xl transition-all ${u.id === user.id ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'hover:bg-slate-50 text-slate-500'}`}
                  >
                    <img src={u.avatar} className="w-8 h-8 rounded-full border border-slate-200" alt="" />
                    <div className="flex-1 text-left">
                      <p className="text-[10px] font-black">{u.username}</p>
                      <p className={`text-[8px] uppercase ${u.id === user.id ? 'text-white/70' : 'text-slate-400'}`}>{u.accountType === 'business' ? 'Бизнес' : 'Личный'}</p>
                    </div>
                    {u.id === user.id && <ChevronRight className="w-4 h-4 text-white" />}
                  </button>
                ))}
                <button 
                  onClick={onAddAccount}
                  className="w-full flex items-center gap-3 p-3 rounded-2xl text-indigo-600 hover:bg-slate-50 transition-all border-t border-slate-100 mt-1"
                >
                  <PlusCircle className="w-8 h-8 p-1.5" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Добавить аккаунт</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mt-8 mb-4 border-b border-slate-100 pb-2">
        <div className="flex gap-6">
          <button className="text-[10px] font-black uppercase tracking-widest text-indigo-600 border-b-2 border-indigo-600 pb-2">Архив</button>
          <button className="text-[10px] font-black uppercase tracking-widest text-slate-400 pb-2">Отметки</button>
        </div>
        <Grid className="w-4 h-4 text-slate-400" />
      </div>

      <div className="grid grid-cols-2 gap-4 pb-20">
        {posts.map(post => (
          <div key={post.id} className="relative aspect-square rounded-[2rem] overflow-hidden border border-slate-100 shadow-sm group">
            <img src={post.imageUrl} alt="post" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Profile;
