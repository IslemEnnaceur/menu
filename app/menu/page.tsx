"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";
import { motion, AnimatePresence } from "framer-motion";
import { MenuHeader } from "@/components/menu/MenuHeader";
import { CategoryNav } from "@/components/menu/CategoryNav";
import { CategoryGrid } from "@/components/menu/CategoryGrid";
import { ProductCard } from "@/components/menu/ProductCard";

export default function Home() {
  const [view, setView] = useState<"categories" | "items">("categories");
  const [activeCategoryId, setActiveCategoryId] = useState<number | null>(null);
  const [activeCategoryName, setActiveCategoryName] = useState<string | null>(null);
  
  const [categories, setCategories] = useState<any[]>([]);
  const [menuItems, setMenuItems] = useState<any[]>([]);
  const [settings, setSettings] = useState<any>({
    restaurant_name: "",
    banner_url: null,
    banner_type: "image",
    logo_url: null,
    instagram_url: "",
    facebook_url: "",
  });
  const [loading, setLoading] = useState(true);

  const supabase = createClient();
  const router = useRouter();

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      const [catsRes, prodsRes, settingsRes] = await Promise.all([
        supabase.from("categories").select("*").order("name"),
        supabase.from("menu_items").select("*").eq("is_active", true).order("name"),
        supabase.from("settings").select("*").maybeSingle()
      ]);

      if (catsRes.data) setCategories(catsRes.data);
      if (prodsRes.data) setMenuItems(prodsRes.data);
      if (settingsRes.error) {
         console.error("Error fetching settings for menu:", settingsRes.error);
      }
      if (settingsRes.data) {
        setSettings({
          ...settingsRes.data,
          banner_url: settingsRes.data.banner_url || null,
          banner_type: settingsRes.data.banner_type || "image",
          restaurant_name: settingsRes.data.restaurant_name || "",
        });
      }
      // Restore state from sessionStorage
      const savedCatId = sessionStorage.getItem("activeCategoryId");
      const savedCatName = sessionStorage.getItem("activeCategoryName");
      
      if (savedCatId && savedCatName) {
        setActiveCategoryId(parseInt(savedCatId));
        setActiveCategoryName(savedCatName);
        setView("items");
      }

      setLoading(false);
    }

    fetchData();
  }, [supabase]);

  const loadCategory = (categoryId: number, categoryName: string) => {
    setActiveCategoryId(categoryId);
    setActiveCategoryName(categoryName);
    setView("items");
    sessionStorage.setItem("activeCategoryId", categoryId.toString());
    sessionStorage.setItem("activeCategoryName", categoryName);
  };

  const goBack = () => {
    setView("categories");
    setActiveCategoryId(null);
    setActiveCategoryName(null);
    sessionStorage.removeItem("activeCategoryId");
    sessionStorage.removeItem("activeCategoryName");
  };

  const handleItemClick = (item: any) => {
    router.push(`/dishviewer/${item.id}`);
  };

  return (
    <div className="flex flex-col h-screen bg-base-100 font-sans overflow-hidden">
      <MenuHeader loading={loading} settings={settings} />

      <CategoryNav 
        categories={categories}
        activeCategoryId={activeCategoryId}
        view={view}
        goBack={goBack}
        loadCategory={loadCategory}
      />

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto bg-base-200/50 pt-0 pb-20 px-4">
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 gap-4"
            >
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="card-cozy p-3 flex gap-4">
                  <Skeleton className="w-24 h-24 rounded-2xl shrink-0" />
                  <div className="flex-1 space-y-2 py-1">
                    <Skeleton className="h-5 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-5 w-1/4" />
                  </div>
                </div>
              ))}
            </motion.div>
          ) : view === "categories" ? (
            <CategoryGrid categories={categories} loadCategory={loadCategory} />
          ) : (
            <motion.div
              key="items"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
            {activeCategoryId !== 0 && (
          <div className="mb-2">
            <h2 className="text-sm font-bold uppercase tracking-widest text-base-content/40 ml-1">{activeCategoryName}</h2>
          </div>
        )}
      
              {menuItems
                .filter((item: any) => item.category_id === activeCategoryId)
                .map((item: any, idx: number) => (
                  <ProductCard 
                    key={item.id} 
                    item={item} 
                    idx={idx} 
                    onClick={handleItemClick} 
                  />
                ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
