
import React, { useState, useRef, useEffect } from 'react';
import { Camera, X, Check, RefreshCw, Zap, Image as ImageIcon, Sparkles, Loader2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

interface CreatePostProps {
  onPost: (imageUrl: string, caption: string) => void;
}

type FilterType = 'none' | 'grayscale' | 'sepia' | 'vivid' | 'cool' | 'warm' | 'invert';

const FILTERS: { name: string; id: FilterType; style: string }[] = [
  { name: 'Normal', id: 'none', style: '' },
  { name: 'Noir', id: 'grayscale', style: 'grayscale(1)' },
  { name: 'Aura', id: 'sepia', style: 'sepia(0.8) hue-rotate(-30deg) saturate(1.2)' },
  { name: 'Vivid', id: 'vivid', style: 'contrast(1.2) saturate(1.5)' },
  { name: 'Cool', id: 'cool', style: 'hue-rotate(180deg) brightness(1.1)' },
  { name: 'Warm', id: 'warm', style: 'sepia(0.4) saturate(1.8) contrast(1.1)' },
  { name: 'Reverse', id: 'invert', style: 'invert(1)' },
];

const CreatePost: React.FC<CreatePostProps> = ({ onPost }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [caption, setCaption] = useState('');
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [activeFilter, setActiveFilter] = useState<FilterType>('none');
  const [isAIGenerating, setIsAIGenerating] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCameraActive(true);
      }
    } catch (err) {
      console.error("Error accessing camera: ", err);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      setIsCameraActive(false);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const filterStr = FILTERS.find(f => f.id === activeFilter)?.style || '';
        ctx.filter = filterStr;
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg');
        setSelectedImage(dataUrl);
        stopCamera();
      }
    }
  };

  const handleImagineVibe = async () => {
    setIsAIGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      // 1. Generate poetic caption
      const textResponse = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: 'Generate a short, atmospheric, and poetic one-sentence social media caption about a futuristic, glowing digital "aura".'
      });
      const aiCaption = textResponse.text || "Eternal radiance in a local loop.";

      // 2. Generate Image
      const imageResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{ text: "A high-quality, abstract digital artwork of a glowing purple and indigo energy aura, glassmorphism style, soft lighting, 4k." }]
        },
        config: { imageConfig: { aspectRatio: "1:1" } }
      });

      let aiImageUrl = "";
      for (const part of imageResponse.candidates[0].content.parts) {
        if (part.inlineData) {
          aiImageUrl = `data:image/png;base64,${part.inlineData.data}`;
          break;
        }
      }

      if (aiImageUrl) {
        setSelectedImage(aiImageUrl);
        setCaption(aiCaption + " #AuraAI");
      }
    } catch (err) {
      console.error("AI Generation Error:", err);
      alert("AI pathways are congested. Using backup filters.");
    } finally {
      setIsAIGenerating(false);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setSelectedImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    if (!selectedImage) startCamera();
    return () => stopCamera();
  }, []);

  return (
    <div className="p-6 h-full flex flex-col gap-6 bg-white animate-in fade-in duration-500 pb-24">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Aura Architect</h2>
        <div className="flex gap-2">
          {!selectedImage && !isAIGenerating && (
             <button onClick={() => fileInputRef.current?.click()} className="text-gray-400 p-2 rounded-xl border border-gray-100">
               <ImageIcon className="w-5 h-5" />
             </button>
          )}
          <button 
            disabled={isAIGenerating}
            onClick={handleImagineVibe} 
            className={`p-2 rounded-xl transition-all ${isAIGenerating ? 'bg-purple-100 text-purple-400 animate-pulse' : 'bg-purple-50 text-purple-600 hover:bg-purple-100'}`}
          >
            {isAIGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <div className="relative aspect-square rounded-[2.5rem] bg-black overflow-hidden shadow-2xl flex flex-col items-center justify-center">
        {isAIGenerating ? (
          <div className="flex flex-col items-center gap-4 text-white">
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-600 animate-ping opacity-20"></div>
            <p className="text-xs font-black uppercase tracking-[0.3em] absolute">Synthesizing...</p>
          </div>
        ) : selectedImage ? (
          <>
            <img src={selectedImage} alt="Preview" className="w-full h-full object-cover" />
            <button 
              onClick={() => { setSelectedImage(null); startCamera(); }}
              className="absolute top-4 right-4 bg-black/60 text-white p-2 rounded-full backdrop-blur-md"
            >
              <X className="w-5 h-5" />
            </button>
          </>
        ) : isCameraActive ? (
          <>
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              className="w-full h-full object-cover"
              style={{ filter: FILTERS.find(f => f.id === activeFilter)?.style }}
            />
            <div className="absolute bottom-4 left-0 right-0 px-4">
               <div className="flex gap-3 overflow-x-auto no-scrollbar pb-6">
                  {FILTERS.map((filter) => (
                    <button 
                      key={filter.id}
                      onClick={() => setActiveFilter(filter.id)}
                      className={`flex-shrink-0 flex flex-col items-center gap-1 px-4 py-1.5 rounded-full border ${activeFilter === filter.id ? 'bg-purple-600 border-purple-600 text-white' : 'bg-black/40 border-white/20 text-white backdrop-blur-md'}`}
                    >
                      <span className="text-[10px] font-black uppercase tracking-widest">{filter.name}</span>
                    </button>
                  ))}
               </div>
               <div className="flex items-center justify-center gap-10">
                 <button onClick={stopCamera} className="p-3 bg-white/10 rounded-full text-white ring-1 ring-white/20">
                   <X className="w-5 h-5" />
                 </button>
                 <button 
                   onClick={capturePhoto}
                   className="w-20 h-20 rounded-full border-[6px] border-white/30 flex items-center justify-center group"
                 >
                   <div className="w-14 h-14 bg-white rounded-full shadow-xl"></div>
                 </button>
                 <button className="p-3 bg-white/10 rounded-full text-white ring-1 ring-white/20">
                   <RefreshCw className="w-5 h-5" />
                 </button>
               </div>
            </div>
          </>
        ) : null}
      </div>

      <canvas ref={canvasRef} className="hidden" />
      <input type="file" accept="image/*" className="hidden" ref={fileInputRef} onChange={handleImageChange} />

      {selectedImage && (
        <div className="flex flex-col gap-5 animate-in slide-in-from-top-4">
          <textarea 
            placeholder="Aura thoughts..."
            className="w-full p-4 rounded-2xl bg-gray-50 border border-gray-100 outline-none focus:border-purple-500 transition-all min-h-[120px] text-sm resize-none font-medium"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
          />
          <button 
            onClick={() => onPost(selectedImage, caption)}
            className="w-full py-4.5 rounded-2xl font-black text-white shadow-xl flex items-center justify-center gap-3 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500"
          >
            <Check className="w-6 h-6" />
            Post Vibe
          </button>
        </div>
      )}
    </div>
  );
};

export default CreatePost;
