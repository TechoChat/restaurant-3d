'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import FoodScene from '@/components/FoodScene';
import AddToCartButton from '@/components/AddToCartButton';
import { useCartStore, FoodItem } from '@/store/cartStore';

const MENU_ITEMS: FoodItem[] = [
  { id: '1', name: 'Cyber Burger', price: 12, description: 'Double stack with neon relish.', modelPath: '' },
  { id: '2', name: 'Plasma Pizza', price: 15, description: 'Radioactive pepperoni slice.', modelPath: '' },
  { id: '3', name: 'Data Fries', price: 6, description: 'Crispy polygons with salt.', modelPath: '' },
];

export default function MenuPage() {
  const [activeItem, setActiveItem] = useState<FoodItem>(MENU_ITEMS[0]);
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <div className="h-screen bg-dark text-white overflow-hidden flex flex-col">
      <Navbar />
      
      <main className="flex-1 max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-6 p-4 md:p-8 h-full">
        
        {/* Left: Menu List (Span 4 columns) */}
        <div className="md:col-span-4 flex flex-col gap-4 overflow-y-auto pr-2 custom-scrollbar max-h-[calc(100vh-120px)]">
          <h2 className="text-2xl font-heading font-black text-white mb-2 sticky top-0 bg-dark z-10 py-2">
            SELECT ITEM
          </h2>
          
          {MENU_ITEMS.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveItem(item)}
              className={`p-5 rounded-xl border cursor-pointer transition-all duration-200 relative ${
                activeItem.id === item.id 
                  ? 'bg-card border-primary shadow-[0_0_15px_rgba(255,61,0,0.2)]' 
                  : 'bg-card/50 border-white/5 hover:bg-card hover:border-white/20'
              }`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className={`text-lg font-bold ${activeItem.id === item.id ? 'text-primary' : 'text-white'}`}>
                    {item.name}
                  </h3>
                  <p className="text-gray-400 text-xs mt-1">{item.description}</p>
                </div>
                <span className="font-mono text-secondary">${item.price}</span>
              </div>
              <div className="mt-3 flex justify-end">
                <button 
                  onClick={(e) => { e.stopPropagation(); addToCart(item); }}
                  className="text-xs bg-white/10 hover:bg-primary hover:text-black text-white px-3 py-1 rounded transition-colors uppercase font-bold tracking-wide"
                >
                  Add +
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Right: 3D Preview (Span 8 columns) */}
        <div className="md:col-span-8 bg-card rounded-3xl relative border border-white/5 overflow-hidden flex flex-col min-h-[300px]">
           {/* Header inside 3D view */}
           <div className="absolute top-6 left-6 z-10">
             <h1 className="text-4xl md:text-6xl font-heading font-black text-white/10 uppercase select-none">
               {activeItem.name}
             </h1>
           </div>

           {/* The 3D Scene */}
           <div className="flex-1 w-full relative z-0">
             {/* We pass the name so the component knows which shape to draw */}
             <FoodScene itemName={activeItem.name} />
           </div>

           {/* Live Indicator */}
           <div className="absolute bottom-6 right-6 flex items-center gap-2 px-3 py-1 rounded-full bg-black/50 backdrop-blur border border-secondary/30 text-secondary text-xs font-mono">
             <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
             INTERACTIVE VIEW
           </div>
        </div>

      </main>
    </div>
  );
}