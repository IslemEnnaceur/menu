"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaInstagram, FaFacebook } from "react-icons/fa";
import { Skeleton } from "@/components/ui/skeleton";

interface MenuHeaderProps {
  loading: boolean;
  settings: {
    restaurant_name: string;
    banner_url: string | null;
    banner_type: string;
    logo_url: string | null;
    instagram_url: string;
    facebook_url: string;
  };
}

export const MenuHeader: React.FC<MenuHeaderProps> = ({ loading, settings }) => {
  return (
    <div className="flex-none bg-base-100 shadow-none z-30 relative">
      <div id="restaurantBanner" className="relative h-32 w-full overflow-hidden">
        {loading ? (
          <Skeleton className="w-full h-full" />
        ) : settings.banner_url ? (
          settings.banner_type === "video" ? (
            <video 
              src={settings.banner_url} 
              className="w-full h-full object-cover" 
              autoPlay 
              muted 
              loop 
              playsInline
            />
          ) : (
            <img
              src={settings.banner_url}
              alt="Banner"
              className="w-full h-full object-cover"
            />
          )
        ) : (
          <div className="w-full h-full bg-base-200 flex items-center justify-center">
            <span className="text-base-content/20 font-bold text-xl uppercase tracking-widest">Cozy Café</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
      </div>
      
      {!loading && settings.logo_url && (
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="absolute top-[112px] left-6 z-40"
        >
          <div className="w-16 h-16 rounded-2xl bg-white p-1.5 shadow-xl border-4 border-base-100">
            <img src={settings.logo_url} alt="Logo" className="w-full h-full object-contain rounded-xl" />
          </div>
        </motion.div>
      )}

      <div className="pt-14 pb-1 px-6 flex flex-col gap-2">
        <div className="flex justify-between items-start">
          <div>
            {loading ? (
              <Skeleton className="h-8 w-48 mb-1" />
            ) : (
              <h1 className="text-xl font-extrabold text-primary tracking-tight">
                {settings.restaurant_name || "Welcome Home"}
              </h1>
            )}
            <p className="text-xs text-base-content/60 font-medium">Sweet Breakfast & Fresh Coffee</p>
          </div>
          
          <div className="flex gap-2">
            {settings.instagram_url && (
              <a href={settings.instagram_url} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-base-200 flex items-center justify-center hover:scale-110 transition-transform">
                <FaInstagram className="text-[#E1306C]" />
              </a>
            )}
            {settings.facebook_url && (
              <a href={settings.facebook_url} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-base-200 flex items-center justify-center hover:scale-110 transition-transform">
                <FaFacebook className="text-[#1877F2]" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
