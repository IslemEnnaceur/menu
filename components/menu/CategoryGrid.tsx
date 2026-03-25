"use client";

import React from "react";
import { motion } from "framer-motion";

interface Category {
  id: number;
  name: string;
}

interface CategoryGridProps {
  categories: Category[];
  loadCategory: (id: number, name: string) => void;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({ categories, loadCategory }) => {
  return (
    <motion.div
      key="categories"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      className="grid grid-cols-2 gap-4 py-2"
    >
      {categories.map((cat, idx) => (
        <motion.div
          key={cat.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.05 }}
          onClick={() => loadCategory(cat.id, cat.name)}
          className="card-cozy overflow-hidden aspect-square flex flex-col items-center justify-center p-4 text-center group cursor-pointer"
        >
          <div className="w-16 h-16 rounded-3xl bg-base-200 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <img src="/dish.svg" className="w-8 h-8 opacity-40 group-hover:opacity-100 transition-opacity" alt="ico" />
          </div>
          <h3 className="font-bold text-base-content">{cat.name}</h3>
          <p className="text-[10px] text-base-content/40 uppercase tracking-widest mt-1">View Collection</p>
        </motion.div>
      ))}
    </motion.div>
  );
};
