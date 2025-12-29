'use client';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import FoodScene from '@/components/FoodScene';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="h-screen w-full bg-dark flex flex-col overflow-hidden relative">
      <Navbar />

      {/* Decorative Background Blob */}
      <div className="absolute top-1/2 right-[-10%] w-[600px] h-[600px] bg-primary rounded-full blur-[150px] opacity-20 pointer-events-none -translate-y-1/2 z-0" />

      <main className="flex-1 w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center px-6 relative z-10">
        
        {/* Left: Text Content */}
        <div className="space-y-6 md:pr-10 text-center md:text-left pt-10 md:pt-0">
          <div className="inline-block px-4 py-1 rounded-full border border-secondary/30 bg-secondary/10 text-secondary text-sm font-bold tracking-wider mb-2">
            FUTURE OF FOOD
          </div>
          
          <h1 className="text-5xl md:text-7xl font-heading font-black leading-tight text-white">
            EAT <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              DIGITAL
            </span>
          </h1>
          
          <p className="text-gray-400 text-lg max-w-md mx-auto md:mx-0 font-body">
            Experience the world's first holographic dining menu. Select your fuel, inspect the models, and order instantly.
          </p>

          <Link href="/menu" className="inline-block">
            <button className="group bg-primary text-black px-8 py-4 rounded-lg font-heading font-black text-lg flex items-center gap-3 hover:bg-white transition-all shadow-neon-primary hover:shadow-none hover:scale-105">
              OPEN MENU <ArrowRight className="group-hover:translate-x-1 transition-transform"/>
            </button>
          </Link>
        </div>

        {/* Right: 3D Content */}
        <div className="w-full h-[50vh] md:h-[600px] relative mt-8 md:mt-0 flex items-center justify-center">
           <div className="absolute inset-0 cursor-grab active:cursor-grabbing">
             <FoodScene itemName="Burger" scale={1.2} />
           </div>
        </div>

      </main>
    </div>
  );
}