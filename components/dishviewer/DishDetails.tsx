"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

interface DishDetailsProps {
  item: any;
  onBack: () => void;
}

export const DishDetails: React.FC<DishDetailsProps> = ({ item, onBack }) => {
  return (
    <motion.div 
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      transition={{ type: "spring", damping: 30, stiffness: 150, delay: 0.2 }}
      className="bg-white rounded-t-[2.5rem] shadow-[0_-15px_60px_-15px_rgba(107,79,59,0.2)] p-6 pt-10 relative z-10 border-t border-primary/5"
    >
      {/* Decorative Handle */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 w-10 h-1 bg-base-200 rounded-full"></div>
      
      <div className="flex justify-between items-start gap-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="flex-1"
        >
          <div className="flex items-center gap-2 mb-1.5">
            <span className="h-[2px] w-3 bg-secondary"></span>
            <span className="text-[9px] font-black uppercase tracking-[0.15em] text-secondary">
              {item.categories?.name || "Breakfast"}
            </span>
          </div>
          <h1 className="text-2xl font-black text-base-content leading-tight">
            {item.name}
          </h1>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", delay: 0.5 }}
          className="bg-primary text-primary-content px-4 py-2 rounded-2xl font-black shadow-lg flex items-center gap-1"
        >
           <span className="text-[10px] opacity-70 font-bold">{item.currency}</span>
           <span className="text-xl">{item.price}</span>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-4 mb-2 lg:mb-4"
      >
        <p className="text-base-content/70 text-base leading-relaxed font-medium italic">
          "{item.description || "A delicious moment waiting for you."}"
        </p>
      </motion.div>

      <motion.div
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ delay: 0.7 }}
         className="mt-6"
      >
        <Button 
          className="w-full h-12 rounded-full bg-primary hover:bg-primary/90 text-primary-content text-base font-black shadow-lg shadow-primary/10 transition-all active:scale-95"
          onClick={onBack}
        >
          Back to Collection
        </Button>
      </motion.div>
    </motion.div>
  );
};
