
import React, { useState, useEffect } from 'react';
import { Search, ChevronLeft, Send, MoreVertical, Camera, MessageCircle, Phone, Video, X, Mic, VideoOff, PhoneOff, Sparkles } from 'lucide-react';
import { Conversation } from '../types';

interface ChatPageProps {
  conversations: Conversation[];
  currentUserId: string;
  onSendMessage: (convId: string, text: string) => void;
  activeChatId: string | null;
  setActiveChatId: (id: string | null) => void;
}

const CallOverlay: React.FC<{ conv: Conversation; type: 'audio' | 'video'; onEnd: () => void }> = ({ conv, type, onEnd }) => {
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setDuration(prev => prev + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDuration = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-[100] bg-gray-900 flex flex-col items-center justify-between py-20 px-10 animate-in fade-in zoom-in duration-500">
      <div className="absolute inset-0 opacity-20">
        <img src={conv.avatar} alt="" className="w-full h-full object-cover blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-6">
        <div className="relative">
          <div className="absolute inset-0 bg-indigo-500 rounded-full blur-2xl opacity-40 animate-pulse scale-150"></div>
          <div className="w-32 h-32 rounded-[3rem] border-4 border-white/20 overflow-hidden relative shadow-2xl">
            <img src={conv.avatar} alt={conv.username} className="w-full h-full object-cover" />
            {type === 'video' && (
               <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                 <Video className="w-8 h-8 text-white/50" />
               </div>
            )}
          </div>
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-black text-white tracking-tight">{conv.username}</h2>
          <p className="text-indigo-300 font-bold tracking-widest uppercase text-[10px] mt-2">
            {duration > 0 ? `Connected • ${formatDuration(duration)}` : 'Calling via AuraNet...'}
          </p>
        </div>
      </div>

      <div className="relative z-10 flex gap-8">
        <button className="p-5 bg-white/10 backdrop-blur-md rounded-full text-white border border-white/10 active:scale-90 transition-transform">
          <Mic className="w-6 h-6" />
        </button>
        <button 
          onClick={onEnd}
          className="p-6 bg-red-500 rounded-full text-white shadow-xl shadow-red-500/30 active:scale-95 transition-transform"
        >
          <PhoneOff className="w-8 h-8" />
        </button>
        <button className="p-5 bg-white/10 backdrop-blur-md rounded-full text-white border border-white/10 active:scale-90 transition-transform">
          {type === 'video' ? <VideoOff className="w-6 h-6" /> : <Video className="w-6 h-6" />}
        </button>
      </div>
    </div>
  );
};

const ChatPage: React.FC<ChatPageProps> = ({ conversations, currentUserId, onSendMessage, activeChatId, setActiveChatId }) => {
  const [messageInput, setMessageInput] = useState('');
  const [activeCall, setActiveCall] = useState<{ type: 'audio' | 'video'; conv: Conversation } | null>(null);
  const [isAITyping, setIsAITyping] = useState(false);

  const activeConv = conversations.find(c => c.id === activeChatId);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (messageInput.trim() && activeChatId) {
      onSendMessage(activeChatId, messageInput);
      setMessageInput('');
      if (activeChatId === 'aura_ai') {
        setIsAITyping(true);
      }
    }
  };

  useEffect(() => {
    if (activeChatId === 'aura_ai' && activeConv) {
       // Mock typing end when new message arrives
       setIsAITyping(false);
    }
  }, [activeConv?.messages.length]);

  if (activeChatId && activeConv) {
    const isAIChat = activeChatId === 'aura_ai';

    return (
      <div className="flex flex-col h-full bg-white fixed inset-0 z-[60] max-w-md mx-auto animate-in slide-in-from-right duration-300">
        {activeCall && <CallOverlay conv={activeCall.conv} type={activeCall.type} onEnd={() => setActiveCall(null)} />}

        <div className={`flex items-center justify-between px-6 py-5 border-b border-gray-50 bg-white/80 backdrop-blur-md sticky top-0 z-10 ${isAIChat ? 'ring-b-2 ring-purple-100' : ''}`}>
          <div className="flex items-center gap-4">
            <button onClick={() => setActiveChatId(null)} className="p-2 -ml-2 text-gray-400 hover:text-gray-900 transition-colors">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <div className="relative">
              <div className={`w-10 h-10 rounded-2xl overflow-hidden border shadow-sm ${isAIChat ? 'p-0.5 bg-gradient-to-tr from-purple-500 to-indigo-500' : 'border-gray-100'}`}>
                <img src={activeConv.avatar} alt={activeConv.username} className="w-full h-full object-cover rounded-[0.9rem]" />
              </div>
              <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 border-2 border-white rounded-full ${isAIChat ? 'bg-purple-500 animate-pulse' : 'bg-green-500'}`}></div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1">
                <h3 className="text-sm font-black text-gray-900">{activeConv.username}</h3>
                {isAIChat && <Sparkles className="w-3 h-3 text-purple-500" />}
              </div>
              <span className={`text-[9px] font-bold uppercase tracking-widest ${isAIChat ? 'text-purple-400' : 'text-green-500'}`}>
                {isAIChat ? 'Synchronized' : 'Active now'}
              </span>
            </div>
          </div>
          <div className="flex gap-2">
            {!isAIChat && (
              <>
                <button onClick={() => setActiveCall({ type: 'audio', conv: activeConv })} className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl"><Phone className="w-4 h-4" /></button>
                <button onClick={() => setActiveCall({ type: 'video', conv: activeConv })} className="p-2.5 bg-purple-50 text-purple-600 rounded-xl"><Video className="w-4 h-4" /></button>
              </>
            )}
            {isAIChat && <div className="p-2.5 bg-purple-50 text-purple-600 rounded-xl"><Sparkles className="w-4 h-4" /></div>}
            <button className="p-2.5 text-gray-300"><MoreVertical className="w-4 h-4" /></button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar bg-[#fafafa]">
          {activeConv.messages.map(msg => {
            const isAI = msg.senderId === 'system_ai';
            return (
              <div key={msg.id} className={`flex flex-col ${msg.senderId === currentUserId ? 'items-end' : 'items-start'}`}>
                <div className={`max-w-[85%] px-5 py-3 rounded-3xl text-sm font-medium shadow-sm transition-all ${
                  msg.senderId === currentUserId 
                  ? 'bg-indigo-600 text-white rounded-br-none shadow-indigo-100' 
                  : isAI 
                    ? 'bg-white text-gray-800 rounded-bl-none border-2 border-purple-50 shadow-purple-100/20' 
                    : 'bg-white text-gray-800 rounded-bl-none border border-gray-100'
                }`}>
                  {msg.text}
                </div>
                <span className="text-[9px] font-bold text-gray-300 uppercase tracking-widest mt-2 px-1">
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            );
          })}
          {isAITyping && (
            <div className="flex items-center gap-2 text-purple-400 px-2 animate-pulse">
              <Sparkles className="w-3 h-3" />
              <span className="text-[9px] font-black uppercase tracking-widest">Architecting response...</span>
            </div>
          )}
        </div>

        <div className="p-6 bg-white border-t border-gray-50">
          <form onSubmit={handleSend} className="flex items-center gap-3">
            <button type="button" className="p-3 bg-gray-50 text-gray-400 rounded-2xl"><Camera className="w-5 h-5" /></button>
            <div className="flex-1 bg-gray-50 rounded-2xl px-5 py-3.5 flex items-center border border-gray-100 focus-within:border-purple-200 transition-all">
              <input 
                type="text" 
                placeholder={isAIChat ? "Input pulse..." : "Write a thought..."}
                className="bg-transparent border-none outline-none text-sm flex-1 font-medium placeholder:text-gray-300"
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
              />
            </div>
            <button 
              type="submit" 
              disabled={!messageInput.trim() || isAITyping}
              className={`p-4 rounded-2xl transition-all shadow-xl ${messageInput.trim() && !isAITyping ? 'bg-indigo-600 text-white shadow-indigo-200' : 'bg-gray-100 text-gray-300'}`}
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full px-6 pt-2 animate-in fade-in duration-500">
      <div className="flex flex-col gap-6 mb-8">
        <h2 className="text-3xl font-black text-gray-900 tracking-tighter">Souls</h2>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search connections..." 
            className="w-full bg-white border border-gray-100 rounded-2xl py-4 pl-12 pr-4 outline-none text-xs font-bold uppercase tracking-wider shadow-sm focus:ring-4 focus:ring-indigo-500/5 transition-all"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {conversations.map(conv => (
          <button 
            key={conv.id}
            onClick={() => setActiveChatId(conv.id)}
            className={`w-full flex items-center gap-5 p-4 rounded-3xl border transition-all group shadow-sm mb-2 ${conv.id === 'aura_ai' ? 'bg-purple-50/30 border-purple-100' : 'bg-white border-white'}`}
          >
            <div className="relative shrink-0">
              <div className={`w-16 h-16 rounded-[1.8rem] overflow-hidden border-2 shadow-md ${conv.id === 'aura_ai' ? 'border-purple-200 ring-2 ring-purple-100' : 'border-white'}`}>
                <img src={conv.avatar} alt={conv.username} className="w-full h-full object-cover" />
              </div>
              <div className={`absolute -bottom-1 -right-1 w-4 h-4 border-[3px] border-white rounded-full ${conv.id === 'aura_ai' ? 'bg-purple-500 animate-pulse' : 'bg-green-500'}`}></div>
            </div>
            <div className="flex-1 text-left">
              <div className="flex items-center gap-1">
                <h4 className={`text-sm font-black group-hover:text-indigo-600 transition-colors ${conv.id === 'aura_ai' ? 'text-purple-600' : 'text-gray-900'}`}>{conv.username}</h4>
                {conv.id === 'aura_ai' && <Sparkles className="w-3 h-3 text-purple-400" />}
              </div>
              <p className="text-xs text-gray-400 font-medium truncate max-w-[180px] mt-1">{conv.lastMessage}</p>
            </div>
            <div className="flex flex-col items-end gap-2">
              <span className="text-[10px] font-black text-indigo-200 uppercase tracking-widest">Now</span>
              <div className={`w-2 h-2 rounded-full ${conv.id === 'aura_ai' ? 'bg-purple-600 animate-ping' : 'bg-indigo-600'}`}></div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ChatPage;
