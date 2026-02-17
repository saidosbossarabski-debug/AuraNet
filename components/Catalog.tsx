
import React, { useState, useRef } from 'react';
import { Plus, X, ShoppingBag, Camera, Image as ImageIcon, Check, Loader2, ArrowRight } from 'lucide-react';
import { Product } from '../types';

interface CatalogProps {
  products: Product[];
  onAddProduct: (p: Product) => void;
}

const Catalog: React.FC<CatalogProps> = ({ products, onAddProduct }) => {
  const [showAdd, setShowAdd] = useState(false);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAdd = () => {
    if (name && price && selectedImage) {
      onAddProduct({
        id: Math.random().toString(),
        name,
        price,
        imageUrl: selectedImage,
        description: description || 'Эксклюзивный товар из коллекции AuraNet.'
      });
      setName('');
      setPrice('');
      setDescription('');
      setSelectedImage(null);
      setShowAdd(false);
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

  return (
    <div className="px-6 pb-20 animate-in fade-in duration-700">
      <div className="flex items-center justify-between py-10">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tighter">Каталог</h2>
          <div className="flex items-center gap-2 mt-1">
             <div className="w-1 h-1 bg-purple-500 rounded-full"></div>
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Вещи со смыслом</p>
          </div>
        </div>
        <button 
          onClick={() => setShowAdd(true)}
          className="p-4 bg-white text-purple-600 rounded-[2rem] shadow-xl border border-purple-50 active:scale-90 transition-all"
        >
          <Plus className="w-6 h-6" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-5">
        {products.map(p => (
          <div 
            key={p.id} 
            onClick={() => setActiveProduct(p)}
            className="aura-card overflow-hidden group shadow-[0_8px_30px_rgb(0,0,0,0.02)] cursor-pointer"
          >
            <div className="aspect-[4/5] relative">
              <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-2xl text-[10px] font-black shadow-sm">
                {p.price} ₽
              </div>
            </div>
            <div className="p-5">
              <h4 className="text-xs font-black text-slate-900 truncate tracking-tight">{p.name}</h4>
              <p className="text-[9px] text-slate-400 mt-1 uppercase font-bold tracking-widest">Подробнее</p>
            </div>
          </div>
        ))}

        {products.length === 0 && (
          <div className="col-span-2 py-32 flex flex-col items-center justify-center gap-5 text-slate-300">
            <div className="w-24 h-24 bg-slate-50 rounded-[3rem] flex items-center justify-center">
               <ShoppingBag className="w-10 h-10 opacity-10" />
            </div>
            <p className="text-[10px] font-black uppercase tracking-[0.3em]">Здесь пока пусто</p>
          </div>
        )}
      </div>

      {/* Просмотр товара */}
      {activeProduct && (
        <div className="fixed inset-0 z-[210] bg-white/80 backdrop-blur-xl flex items-end justify-center p-6 animate-in fade-in duration-500">
          <div className="bg-white w-full max-w-sm rounded-[3.5rem] overflow-hidden shadow-[0_30px_100px_rgba(0,0,0,0.1)] border border-slate-50 animate-in slide-in-from-bottom-12">
            <div className="aspect-[4/5] relative">
              <img src={activeProduct.imageUrl} alt="" className="w-full h-full object-cover" />
              <button onClick={() => setActiveProduct(null)} className="absolute top-6 right-6 p-4 bg-black/10 backdrop-blur-md text-white rounded-full hover:bg-black/20 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-10 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-black text-slate-900 tracking-tighter">{activeProduct.name}</h3>
                <span className="text-xl font-black text-purple-600 tracking-tight">{activeProduct.price} ₽</span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed font-medium">{activeProduct.description}</p>
              <button className="w-full bg-slate-900 text-white p-6 rounded-[2rem] font-black text-sm tracking-widest uppercase flex items-center justify-center gap-3 shadow-2xl shadow-slate-200 active:scale-95 transition-all">
                Добавить в корзину <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Добавление товара */}
      {showAdd && (
        <div className="fixed inset-0 z-[200] bg-white/95 backdrop-blur-2xl p-8 flex flex-col animate-in zoom-in-95 duration-500 overflow-y-auto">
          <div className="flex-1 w-full max-w-sm mx-auto flex flex-col justify-center space-y-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-3xl font-black text-slate-900 tracking-tighter">Новый лот</h3>
              <button onClick={() => setShowAdd(false)} className="text-slate-300 p-2 hover:text-slate-900 transition-colors"><X className="w-8 h-8" /></button>
            </div>

            <div 
              onClick={() => fileInputRef.current?.click()}
              className="aspect-square rounded-[3rem] bg-slate-50 border-2 border-dashed border-slate-100 flex flex-col items-center justify-center gap-4 cursor-pointer overflow-hidden relative group hover:bg-slate-100/50 transition-colors shadow-inner"
            >
              {selectedImage ? (
                <img src={selectedImage} alt="Preview" className="w-full h-full object-cover" />
              ) : (
                <>
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md">
                    <ImageIcon className="w-6 h-6 text-purple-500" />
                  </div>
                  <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Загрузить фото</p>
                </>
              )}
            </div>
            <input type="file" accept="image/*" className="hidden" ref={fileInputRef} onChange={handleImageChange} />

            <div className="space-y-4">
              <input 
                type="text" value={name} onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-50/50 border border-slate-100 rounded-[1.5rem] p-5 text-slate-900 font-bold outline-none focus:ring-4 focus:ring-purple-500/5 focus:border-purple-200 transition-all"
                placeholder="Название товара"
              />
              <input 
                type="text" value={price} onChange={(e) => setPrice(e.target.value)}
                className="w-full bg-slate-50/50 border border-slate-100 rounded-[1.5rem] p-5 text-slate-900 font-bold outline-none focus:ring-4 focus:ring-purple-500/5 focus:border-purple-200 transition-all"
                placeholder="Стоимость (₽)"
              />
              <textarea 
                value={description} onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-slate-50/50 border border-slate-100 rounded-[1.5rem] p-5 text-slate-900 font-medium outline-none focus:ring-4 focus:ring-purple-500/5 focus:border-purple-200 h-28 resize-none transition-all"
                placeholder="Опишите ценность этого предмета..."
              />
            </div>

            <button 
              onClick={handleAdd}
              disabled={!name || !price || !selectedImage}
              className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 disabled:opacity-30 text-white p-6 rounded-[2rem] font-black text-sm uppercase tracking-widest shadow-xl shadow-purple-100 transition-all active:scale-95"
            >
              Опубликовать в каталоге
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Catalog;
