'use client';
import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';

export default function Navbar() {
  const cart = useCartStore((state) => state.cart);

  return (
    <nav className="flex items-center justify-between p-6 bg-dark/80 backdrop-blur-md border-b border-gray-800 sticky top-0 z-50">
      <Link href="/" className="text-3xl font-heading font-black tracking-tighter text-white">
        NEON<span className="text-primary drop-shadow-[0_0_8px_rgba(255,61,0,0.8)]">EATS</span>
      </Link>
      
      <div className="flex gap-8 font-heading font-bold text-gray-400">
        <Link href="/" className="hover:text-secondary hover:drop-shadow-[0_0_5px_rgba(0,229,255,0.8)] transition-all">HOME</Link>
        <Link href="/menu" className="hover:text-secondary hover:drop-shadow-[0_0_5px_rgba(0,229,255,0.8)] transition-all">MENU</Link>
      </div>

      <Link href="/cart" className="relative p-3 bg-card rounded-full hover:bg-gray-800 transition border border-gray-700 hover:border-secondary group">
        <ShoppingCart className="text-gray-300 group-hover:text-secondary transition-colors" size={20} />
        {cart.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-neon-primary">
            {cart.length}
          </span>
        )}
      </Link>
    </nav>
  );
}