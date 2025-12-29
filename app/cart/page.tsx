'use client';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { useCartStore } from '@/store/cartStore';
import { Trash2, ArrowRight, ShoppingBag } from 'lucide-react';

export default function CartPage() {
  const { cart, removeFromCart, clearCart } = useCartStore();
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-dark text-white font-body selection:bg-primary selection:text-black">
      <Navbar />
      
      <div className="max-w-5xl mx-auto p-6 md:p-12">
        <h1 className="text-4xl md:text-6xl font-heading font-black mb-10 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
          YOUR <span className="text-primary drop-shadow-[0_0_10px_rgba(255,61,0,0.5)]">TRAY</span>
        </h1>
        
        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center border border-dashed border-gray-800 rounded-3xl bg-card/20">
            <ShoppingBag size={64} className="text-gray-700 mb-6" />
            <h2 className="text-2xl font-bold text-gray-400 mb-2">Your tray is empty</h2>
            <p className="text-gray-600 mb-8 max-w-sm">
              The digital kitchen is waiting. Add some holographic fuel to your order.
            </p>
            <Link href="/menu">
              <button className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-primary hover:text-white transition-all shadow-xl">
                Go to Menu
              </button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Left Column: Cart Items List */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item, idx) => (
                <div 
                  key={`${item.id}-${idx}`} 
                  className="group flex flex-col sm:flex-row justify-between items-center p-6 bg-card rounded-2xl border border-white/5 hover:border-primary/50 transition-all hover:shadow-[0_0_20px_rgba(255,61,0,0.1)]"
                >
                   <div className="flex items-center gap-4 w-full sm:w-auto">
                     {/* Number Badge */}
                     <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-xs font-mono text-gray-400 border border-white/10">
                       {idx + 1}
                     </div>
                     <div>
                       <h3 className="font-heading font-bold text-xl text-white group-hover:text-primary transition-colors">
                         {item.name}
                       </h3>
                       <p className="text-secondary text-sm font-mono tracking-wide">
                         ${item.price.toFixed(2)}
                       </p>
                     </div>
                   </div>

                   <button 
                     onClick={() => removeFromCart(item.id)}
                     className="mt-4 sm:mt-0 p-3 rounded-full hover:bg-red-500/10 text-gray-500 hover:text-red-500 transition-colors"
                     title="Remove Item"
                   >
                     <Trash2 size={20} />
                   </button>
                </div>
              ))}
              
              <button 
                onClick={clearCart} 
                className="text-gray-500 hover:text-white text-sm underline underline-offset-4 mt-4 block"
              >
                Clear all items
              </button>
            </div>
            
            {/* Right Column: Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-card rounded-3xl p-8 border border-white/10 sticky top-24">
                <h3 className="text-xl font-heading font-bold text-white mb-6 border-b border-gray-800 pb-4">
                  ORDER SUMMARY
                </h3>
                
                <div className="space-y-3 mb-8 text-sm">
                  <div className="flex justify-between text-gray-400">
                    <span>Subtotal</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Cyber Tax (5%)</span>
                    <span>${(total * 0.05).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Delivery</span>
                    <span className="text-primary">FREE</span>
                  </div>
                </div>

                <div className="flex justify-between items-center mb-8 pt-4 border-t border-gray-800">
                   <span className="text-lg font-bold text-white">Total</span>
                   <span className="text-3xl font-heading font-black text-secondary">
                     ${(total * 1.05).toFixed(2)}
                   </span>
                </div>

                <button className="w-full bg-primary text-black py-4 rounded-xl font-heading font-black text-lg flex justify-center items-center gap-2 hover:bg-white transition-all shadow-neon-primary hover:shadow-none active:scale-95">
                  CHECKOUT <ArrowRight size={20} />
                </button>
                
                <p className="text-center text-xs text-gray-600 mt-4 font-mono">
                  SECURE ENCRYPTED TRANSACTION
                </p>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}