"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaCube, FaArrowRight } from "react-icons/fa";

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  currency: string;
  link: string | null;
  item_name_on_bucket: boolean;
}

interface ProductCardProps {
  item: MenuItem;
  idx: number;
  onClick: (item: MenuItem) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ item, idx, onClick }) => {
  return (
    <motion.div
      key={item.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.05 }}
      onClick={() => onClick(item)}
      className="card-cozy p-3 flex gap-4 cursor-pointer active:scale-95 transition-transform"
    >
      <div className="relative w-24 h-24 rounded-2xl overflow-hidden shrink-0 border border-base-200">
        <img
          src={item.link || "/dish.svg"}
          alt={item.name}
          className="w-full h-full object-cover"
        />
        {item.item_name_on_bucket && (
          <div className="absolute top-1.5 right-1.5 bg-primary/90 text-primary-content p-1 rounded-lg text-[10px]">
            <FaCube />
          </div>
        )}
      </div>
      
      <div className="flex-1 flex flex-col justify-between py-0.5">
        <div>
          <h3 className="font-bold text-base-content text-lg leading-tight line-clamp-1">{item.name}</h3>
          <p className="text-xs text-base-content/60 mt-1 line-clamp-2 leading-relaxed">
            {item.description || "Freshly prepared for you."}
          </p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <span className="text-primary font-bold text-base">
            {item.price > 0 ? `${item.currency} ${item.price}` : "Free"}
          </span>
          <div className="w-6 h-6 rounded-full bg-base-200 flex items-center justify-center text-primary/40">
            <FaArrowRight className="text-[10px]" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};
