"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Menu } from "lucide-react";
interface Category {
  id: number;
  name: string;
}

interface CategoryNavProps {
  categories: Category[];
  activeCategoryId: number | null;
  view: "categories" | "items";
  goBack: () => void;
  loadCategory: (id: number, name: string) => void;
}

export const CategoryNav: React.FC<CategoryNavProps> = ({
  categories,
  activeCategoryId,
  view,
  goBack,
  loadCategory,
}) => {
  return (
    <div className="px-4 pb-2 overflow-x-auto no-scrollbar scroll-smooth">
      <div className="flex gap-2 min-w-max px-2">
        <button
          onClick={goBack}
          className={cn(
            "btn-cozy px-5 py-2 text-sm whitespace-nowrap transition-all flex items-center gap-2",
            view === "categories" 
              ? "bg-primary text-primary-content shadow-lg shadow-primary/20" 
              : "bg-base-200 text-base-content hover:bg-base-300"
          )}
        >
          <Menu>Menu </Menu>
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => loadCategory(cat.id, cat.name)}
            className={cn(
              "btn-cozy px-5 py-1.5 text-sm whitespace-nowrap transition-all",
              activeCategoryId === cat.id && view === "items"
                ? "bg-primary text-primary-content shadow-lg shadow-primary/20" 
                : "bg-base-200 text-base-content hover:bg-base-300"
            )}
          >
            {cat.name}
          </button>
        ))}
      </div>
    </div>
  );
};
