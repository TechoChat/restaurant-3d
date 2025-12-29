'use client';
import { Plus } from 'lucide-react';

interface Props {
  onClick: () => void;
}

export default function AddToCartButton({ onClick }: Props) {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className="flex items-center gap-2 bg-primary text-black hover:bg-white hover:text-primary px-5 py-2 rounded font-heading font-bold transition-all shadow-neon-primary hover:shadow-none active:scale-95"
    >
      <Plus size={18} /> ADD
    </button>
  );
}