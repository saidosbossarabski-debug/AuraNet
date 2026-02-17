
import React, { useState, useEffect } from 'react';
import { Home, Search, Camera as CameraIcon, User as UserIcon, MessageCircle, Globe, Sparkles, ShoppingBag, PlusCircle, LogOut } from 'lucide-react';
import { Post, User as UserType, View, Comment, Conversation, AccountType, Product } from './types';
import Feed from './components/Feed';
import CreatePost from './components/CreatePost';
import Profile from './components/Profile';
import SearchPage from './components/SearchPage';
import ChatPage from './components/ChatPage';
import Browser from './components/Browser';
import Onboarding from './components/Onboarding';
import Catalog from './components/Catalog';
import { GoogleGenAI } from "@google/genai";

const INITIAL_POSTS: Post[] = [
  {
    id: '1',
    userId: 'user1',
    username: 'nature_explorer',
    userAvatar: 'https://picsum.photos/id/64/150/150',
    imageUrl: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=600',
    caption: 'Утренний туман в лесу — это магия в чистом виде. ✨',
    likes: 245,
    dislikes: 1,
    comments: [],
    timestamp: Date.now() - 3600000,
  }
];

const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: 'aura_ai',
    userId: 'system_ai',
    username: 'Aura AI',
    avatar: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=200',
    messages: [
      { id: 'ai1', senderId: 'system_ai', text: 'Приветствую в AuraNet. Я помогу тебе настроиться на нужную волну.', timestamp: Date.now() }
    ],
    lastMessage: 'Я помогу тебе настроиться на нужную волну.'
  }
];

const App: React.FC = () => {
  const [users, setUsers] = useState<UserType[]>([]);
  const [activeUserIndex, setActiveUserIndex] = useState<number>(-1);
  const [view, setView] = useState<View>('feed');
  const [posts, setPosts] = useState<Post[]>([]);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    const savedUsers = localStorage.getItem('auranet_users');
    const savedPosts = localStorage.getItem('auranet_posts');
    const savedChats = localStorage.getItem('auranet_chats');
    const savedIndex = localStorage.getItem('auranet_active_index');
    
    if (savedUsers) {
      const parsedUsers = JSON.parse(savedUsers);
      setUsers(parsedUsers);
      if (savedIndex !== null && savedIndex !== "-1") {
        setActiveUserIndex(parseInt(savedIndex));
      } else if (parsedUsers.length > 0) {
        setActiveUserIndex(0);
      }
    }
    
    if (savedPosts) setPosts(JSON.parse(savedPosts));
    else setPosts(INITIAL_POSTS);
    
    if (savedChats) setConversations(JSON.parse(savedChats));
    else setConversations(INITIAL_CONVERSATIONS);
  }, []);

  useEffect(() => {
    localStorage.setItem('auranet_users', JSON.stringify(users));
    localStorage.setItem('auranet_active_index', activeUserIndex.toString());
  }, [users, activeUserIndex]);

  useEffect(() => {
    if (posts.length > 0) localStorage.setItem('auranet_posts', JSON.stringify(posts));
  }, [posts]);

  const activeUser = activeUserIndex >= 0 ? users[activeUserIndex] : null;

  const handleRegister = (email: string, name: string, type: AccountType) => {
    const newUser: UserType = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      username: name,
      avatar: `https://picsum.photos/seed/${name}/150/150`,
      bio: type === 'business' ? 'Премиальный бизнес-профиль' : 'Создаю свою цифровую ауру.',
      accountType: type,
      products: type === 'business' ? [] : undefined
    };
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    setActiveUserIndex(updatedUsers.length - 1);
    setShowOnboarding(false);
  };

  const switchAccount = (index: number) => {
    setActiveUserIndex(index);
    setView('feed');
  };

  const handleLike = (postId: string) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        const isLiked = !post.isLiked;
        return {
          ...post,
          isLiked,
          likes: isLiked ? post.likes + 1 : post.likes - 1,
          isDisliked: false,
          dislikes: post.isDisliked ? post.dislikes - 1 : post.dislikes
        };
      }
      return post;
    }));
  };

  const handleDislike = (postId: string) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        const isDisliked = !post.isDisliked;
        return {
          ...post,
          isDisliked,
          dislikes: isDisliked ? post.dislikes + 1 : post.dislikes - 1,
          isLiked: false,
          likes: post.isLiked ? post.likes - 1 : post.likes
        };
      }
      return post;
    }));
  };

  const handleAddComment = (postId: string, text: string) => {
    if (!activeUser) return;
    const newComment: Comment = {
      id: Math.random().toString(36).substr(2, 9),
      userId: activeUser.id,
      username: activeUser.username,
      text,
      timestamp: Date.now(),
    };
    setPosts(prev => prev.map(post => {
      if (post.id === postId) return { ...post, comments: [...post.comments, newComment] };
      return post;
    }));
  };

  const handleCreatePost = (imageUrl: string, caption: string) => {
    if (!activeUser) return;
    const newPost: Post = {
      id: Math.random().toString(36).substr(2, 9),
      userId: activeUser.id,
      username: activeUser.username,
      userAvatar: activeUser.avatar,
      imageUrl,
      caption,
      likes: 0,
      dislikes: 0,
      comments: [],
      timestamp: Date.now(),
      isBusiness: activeUser.accountType === 'business'
    };
    setPosts([newPost, ...posts]);
    setView('feed');
  };

  const handleSendMessage = async (convId: string, text: string) => {
    if (!activeUser) return;
    const newMessage = { id: Date.now().toString(), senderId: activeUser.id, text, timestamp: Date.now() };
    setConversations(prev => prev.map(conv => {
      if (conv.id === convId) return { ...conv, messages: [...conv.messages, newMessage], lastMessage: text };
      return conv;
    }));

    if (convId === 'aura_ai') {
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: text,
          config: { systemInstruction: "Ты — Aura AI, эстетичное нейронное ядро AuraNet. Отвечай кратко, изящно и на русском языке." }
        });
        const aiText = response.text || "Мои системы перезагружаются.";
        setConversations(prev => prev.map(conv => {
          if (conv.id === 'aura_ai') return { ...conv, messages: [...conv.messages, { id: Date.now().toString(), senderId: 'system_ai', text: aiText, timestamp: Date.now() }], lastMessage: aiText };
          return conv;
        }));
      } catch (e) { console.error(e); }
    }
  };

  if (users.length === 0 || showOnboarding) {
    return <Onboarding onComplete={handleRegister} onCancel={() => setShowOnboarding(false)} isAdding={users.length > 0} />;
  }

  const showHeader = !activeChatId;

  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto relative overflow-hidden bg-[#fdfcfd] shadow-[0_0_100px_rgba(0,0,0,0.05)]">
      {showHeader && (
        <header className="sticky top-0 z-[100] px-6 py-6 flex items-center justify-between pointer-events-none animate-in fade-in duration-500">
          <div className="pointer-events-auto flex flex-col">
            <h1 
              onClick={() => { setView('feed'); setActiveChatId(null); }}
              className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent cursor-pointer"
            >
              AuraNet
            </h1>
            <div className="flex items-center gap-1.5 mt-1">
               <div className={`w-1.5 h-1.5 rounded-full ${activeUser?.accountType === 'business' ? 'bg-purple-500' : 'bg-indigo-400'}`}></div>
               <span className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.2em]">
                 {activeUser?.accountType === 'business' ? 'Business Node' : 'Personal Node'}
               </span>
            </div>
          </div>
          <div className="flex gap-2 pointer-events-auto">
            {activeUser?.accountType === 'business' && (
              <button 
                onClick={() => { setView('catalog'); setActiveChatId(null); }}
                className={`p-3 rounded-full transition-all shadow-sm flex items-center gap-2 ${view === 'catalog' ? 'bg-purple-600 text-white shadow-purple-200' : 'bg-white border border-slate-100 text-purple-600'}`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="text-[10px] font-black uppercase pr-1">Каталог</span>
              </button>
            )}
            <button 
              onClick={() => { setView('chat'); setActiveChatId('aura_ai'); }}
              className={`p-3 rounded-full transition-all shadow-sm ${activeChatId === 'aura_ai' ? 'bg-indigo-600 text-white shadow-indigo-200' : 'bg-white border border-slate-100 text-indigo-500'}`}
            >
              <Sparkles className="w-5 h-5" />
            </button>
          </div>
        </header>
      )}

      <main className={`flex-1 pb-32 no-scrollbar overflow-y-auto ${showHeader ? 'pt-2' : 'pt-0'}`}>
        {view === 'feed' && <Feed posts={posts} onLike={handleLike} onDislike={handleDislike} onAddComment={handleAddComment} />}
        {view === 'create' && <CreatePost onPost={handleCreatePost} />}
        {view === 'profile' && (
          <Profile 
            user={activeUser!} 
            posts={posts.filter(p => p.userId === activeUser?.id)} 
            setView={setView} 
            users={users}
            onSwitchAccount={switchAccount}
            onAddAccount={() => setShowOnboarding(true)}
          />
        )}
        {view === 'search' && <SearchPage />}
        {view === 'browser' && <Browser />}
        {view === 'catalog' && (
          <Catalog 
            products={activeUser?.products || []} 
            onAddProduct={(p) => {
              const updatedUsers = [...users];
              updatedUsers[activeUserIndex].products = [...(updatedUsers[activeUserIndex].products || []), p];
              setUsers(updatedUsers);
            }} 
          />
        )}
        {view === 'chat' && (
          <ChatPage 
            conversations={conversations} 
            currentUserId={activeUser!.id} 
            onSendMessage={handleSendMessage}
            activeChatId={activeChatId}
            setActiveChatId={setActiveChatId}
          />
        )}
      </main>

      <div className={`fixed bottom-10 left-1/2 -translate-x-1/2 w-[85%] max-w-[320px] z-[100] transition-all duration-700 ${!showHeader ? 'translate-y-40 opacity-0' : 'translate-y-0 opacity-100'}`}>
        <nav className="glass-panel rounded-full p-2 flex items-center justify-between shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white">
          <button onClick={() => { setView('feed'); setActiveChatId(null); }} className={`flex-1 flex justify-center p-4 rounded-full transition-all ${view === 'feed' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-slate-400 hover:text-indigo-600'}`}>
            <Home className="w-5 h-5" />
          </button>
          <button onClick={() => { setView('search'); setActiveChatId(null); }} className={`flex-1 flex justify-center p-4 rounded-full transition-all ${view === 'search' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-indigo-600'}`}>
            <Search className="w-5 h-5" />
          </button>
          <button 
            onClick={() => { setView('create'); setActiveChatId(null); }} 
            className="flex-1 flex justify-center items-center h-14 w-14 rounded-full transition-all relative -top-3 bg-gradient-to-tr from-indigo-500 to-purple-600 text-white scale-110 shadow-2xl active:scale-95"
          >
            <CameraIcon className="w-6 h-6" />
          </button>
          
          <button onClick={() => { setView('chat'); setActiveChatId(null); }} className={`flex-1 flex justify-center p-4 rounded-full transition-all ${view === 'chat' && !activeChatId ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-indigo-600'}`}>
            <MessageCircle className="w-5 h-5" />
          </button>

          <button onClick={() => { setView('profile'); setActiveChatId(null); }} className={`flex-1 flex justify-center p-4 rounded-full transition-all ${view === 'profile' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-indigo-600'}`}>
            <UserIcon className="w-5 h-5" />
          </button>
        </nav>
      </div>
    </div>
  );
};

export default App;
