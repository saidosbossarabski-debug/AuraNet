
import React, { useState } from 'react';
import { User, Briefcase, Sparkles, ArrowRight, Mail, ShieldCheck, ChevronLeft, Loader2 } from 'lucide-react';
import { AccountType } from '../types';

interface OnboardingProps {
  onComplete: (email: string, name: string, type: AccountType) => void;
  onCancel?: () => void;
  isAdding?: boolean;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete, onCancel, isAdding }) => {
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [type, setType] = useState<AccountType | null>(null);
  const [step, setStep] = useState(1);
  const [isSending, setIsSending] = useState(false);

  const handleSendCode = () => {
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setStep(2);
    }, 2000);
  };

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const mockCode = "1234";

  return (
    <div className="fixed inset-0 bg-[#f8fafc] flex flex-col items-center justify-center p-8 z-[200]">
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-100 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-100 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative w-full max-w-sm space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="text-center space-y-4">
          <div className="w-20 h-20 bg-white rounded-[2.5rem] mx-auto flex items-center justify-center shadow-2xl border border-slate-100">
            <Sparkles className="w-10 h-10 text-indigo-600" />
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter">AuraNet</h1>
          <p className="text-slate-500 font-medium italic">Синхронизация сознания...</p>
        </div>

        <div className="bg-white border border-slate-100 rounded-[2.5rem] p-8 space-y-6 shadow-xl relative overflow-hidden">
          {isAdding && step === 1 && (
            <button onClick={onCancel} className="absolute top-4 left-4 text-slate-400 hover:text-slate-900 transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          {step === 1 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-indigo-600 uppercase tracking-widest ml-1">Электронная почта</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input 
                    type="email" 
                    placeholder="mail@aura.net"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-slate-900 outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-bold"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>
              <button 
                disabled={!email.includes('@') || isSending}
                onClick={handleSendCode}
                className="w-full bg-indigo-600 disabled:opacity-30 text-white p-5 rounded-2xl font-black flex items-center justify-center gap-3 shadow-lg shadow-indigo-200"
              >
                {isSending ? <Loader2 className="w-5 h-5 animate-spin" /> : "Отправить код"} 
                {!isSending && <ArrowRight className="w-5 h-5" />}
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-indigo-600 uppercase tracking-widest ml-1">Код подтверждения</label>
                <div className="relative">
                  <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input 
                    type="text" 
                    maxLength={4}
                    placeholder="Введите 1234"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-slate-900 outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-bold tracking-[0.5em] text-center"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                  />
                </div>
                <p className="text-[9px] text-slate-400 text-center mt-2">Код отправлен на {email}</p>
              </div>
              <button 
                disabled={code !== mockCode}
                onClick={handleNext}
                className="w-full bg-indigo-600 disabled:opacity-30 text-white p-5 rounded-2xl font-black flex items-center justify-center gap-3 shadow-lg shadow-indigo-200"
              >
                Подтвердить
              </button>
              <button onClick={handleBack} className="w-full text-slate-400 text-[10px] font-black uppercase tracking-widest">Назад</button>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-indigo-600 uppercase tracking-widest ml-1">Имя в AuraNet</label>
                <input 
                  type="text" 
                  placeholder="Как вас называть?"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-5 text-slate-900 outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-bold"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <button 
                disabled={!name.trim()}
                onClick={handleNext}
                className="w-full bg-indigo-600 disabled:opacity-30 text-white p-5 rounded-2xl font-black flex items-center justify-center gap-3 shadow-lg"
              >
                Далее
              </button>
              <button onClick={handleBack} className="w-full text-slate-400 text-[10px] font-black uppercase tracking-widest">Назад</button>
            </div>
          )}

          {step === 4 && ( step === 4 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setType('personal')}
                  className={`flex flex-col items-center gap-4 p-6 rounded-3xl border-2 transition-all ${type === 'personal' ? 'bg-indigo-50 border-indigo-500 text-indigo-900 shadow-md' : 'bg-slate-50 border-slate-100 text-slate-400'}`}
                >
                  <User className="w-6 h-6 text-indigo-500" />
                  <span className="text-[9px] font-black uppercase tracking-widest">Личный</span>
                </button>

                <button 
                  onClick={() => setType('business')}
                  className={`flex flex-col items-center gap-4 p-6 rounded-3xl border-2 transition-all ${type === 'business' ? 'bg-purple-50 border-purple-500 text-purple-900 shadow-md' : 'bg-slate-50 border-slate-100 text-slate-400'}`}
                >
                  <Briefcase className="w-6 h-6 text-purple-500" />
                  <span className="text-[9px] font-black uppercase tracking-widest">Бизнес</span>
                </button>
              </div>

              <button 
                disabled={!type}
                onClick={() => onComplete(email, name, type!)}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 rounded-[2rem] font-black text-lg shadow-xl active:scale-95 transition-all"
              >
                Создать Ауру
              </button>
              <button onClick={handleBack} className="w-full text-slate-400 text-[10px] font-black uppercase tracking-widest">Назад</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
