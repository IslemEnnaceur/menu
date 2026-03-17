"use client";

import React from "react";
import { FaArrowLeft } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

interface CategoryFormProps {
  editingCategory: any;
  catName: string;
  setCatName: (val: string) => void;
  onClose: () => void;
  onSave: (e: React.FormEvent) => void;
}

export const CategoryForm: React.FC<CategoryFormProps> = ({
  editingCategory,
  catName,
  setCatName,
  onClose,
  onSave,
}) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" onClick={onClose}>
          <FaArrowLeft />
        </Button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {editingCategory ? "Edit Category" : "Add New Category"}
          </h1>
          <p className="text-slate-500 mt-1">
            {editingCategory 
              ? "Make changes to the category details below." 
              : "Create a new category for your menu items."}
          </p>
        </div>
      </div>
      
      <Card>
        <CardContent className="p-6">
          <form onSubmit={onSave} className="space-y-6">
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="catName">Category Name</Label>
                <Input
                  id="catName"
                  placeholder="e.g. Desserts"
                  value={catName}
                  onChange={(e) => setCatName(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-4 pt-4 border-t">
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit">
                {editingCategory ? "Save Changes" : "Create Category"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};
