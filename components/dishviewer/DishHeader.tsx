"use client";

import React from "react";
import { FaArrowLeft } from "react-icons/fa";
import { Button } from "@/components/ui/button";

interface DishHeaderProps {
  onBack: () => void;
}

export const DishHeader: React.FC<DishHeaderProps> = ({ onBack }) => {
  return (
    <div className="absolute top-0 left-0 right-0 z-20 p-6 flex items-center justify-between pointer-events-none">
      <Button 
        variant="ghost" 
        size="icon" 
        className="rounded-2xl shadow-xl pointer-events-auto bg-white/90 backdrop-blur-md hover:bg-white border border-primary/10 w-12 h-12"
        onClick={onBack}
      >
        <FaArrowLeft className="text-primary text-xl" />
      </Button>
    </div>
  );
};
