"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { FaCube } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { DishHeader } from "@/components/dishviewer/DishHeader";
import { DishDetails } from "@/components/dishviewer/DishDetails";

// Create a type-safe wrapper for the custom element
const ModelViewer = (props: any) => {
  return React.createElement("model-viewer", props);
};

export default function DishViewer() {
  const params = useParams();
  const id = params?.id;
  const router = useRouter();
  const [item, setItem] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    // Dynamic import of model-viewer to avoid SSR issues
    if (typeof window !== "undefined") {
      import("@google/model-viewer");
    }

    async function fetchItem() {
      if (!id) return;
      
      // Fetch item and its category name
      const { data, error } = await supabase
        .from("menu_items")
        .select(`
          *,
          categories (
            name
          )
        `)
        .eq("id", id)
        .single();

      if (error) {
        console.error("Error fetching item:", error);
      } else if (data) {
        setItem(data);
      }
      setLoading(false);
    }
    
    fetchItem();
  }, [id, supabase]);

  if (loading) {
    return (
      <div className="flex flex-col h-screen items-center justify-center bg-base-100">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
        <p className="text-base-content/60 font-medium">Loading dish details...</p>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="flex flex-col h-screen items-center justify-center bg-base-100 p-6 text-center">
        <h2 className="text-2xl font-bold text-base-content mb-2">Oops!</h2>
        <p className="text-base-content/60 mb-6">We couldn't find the product you're looking for.</p>
        <Button className="bg-primary hover:bg-primary/90 text-primary-content rounded-full px-8" onClick={() => router.push("/menu")}>Back to Menu</Button>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col h-screen bg-base-100 overflow-hidden font-sans"
    >
      <DishHeader onBack={() => router.back()} />

      {/* 3D Viewer Area */}
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="relative flex-1 bg-[radial-gradient(circle_at_center,_var(--color-base-200)_0%,_var(--color-base-100)_100%)]"
      >
        {item.item_name_on_bucket ? (
          <ModelViewer
            src={item.item_name_on_bucket}
            ar
            ar-modes="webxr scene-viewer quick-look"
            camera-controls
            shadow-intensity="1"
            auto-rotate
            touch-action="pan-y"
            interaction-prompt="auto"
            style={{ width: "100%", height: "100%", "--poster-color": "transparent" } as any}
          >
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 bg-primary/80 backdrop-blur-md px-6 py-2.5 rounded-full text-primary-content text-xs font-bold flex items-center gap-3 pointer-events-none shadow-2xl">
              <FaCube className="animate-pulse text-secondary" />
              Interact with 3D Dish
            </div>
          </ModelViewer>
        ) : (
          <div className="flex flex-col items-center justify-center h-full p-8 text-center">
             {item.link ? (
               <motion.img 
                 initial={{ y: 20, opacity: 0 }}
                 animate={{ y: 0, opacity: 1 }}
                 src={item.link} 
                 alt={item.name} 
                 className="max-w-[80%] max-h-72 object-contain mb-8 drop-shadow-[0_20px_40px_rgba(107,79,59,0.3)] rounded-[2.5rem]" 
               />
             ) : (
               <FaCube className="text-9xl mb-6 text-primary/10" />
             )}
             <div className="bg-base-200/50 px-4 py-1 rounded-full inline-block mb-3">
               <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-primary/40">Classic View</span>
             </div>
          </div>
        )}
      </motion.div>

      <DishDetails item={item} onBack={() => router.back()} />
    </motion.div>
  );
}
