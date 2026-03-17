"use client";

import React from "react";
import { FaArrowLeft, FaCube } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";

type Category = {
  id: number;
  name: string;
};

interface ProductFormProps {
  editingProduct: any;
  categories: Category[];
  formData: any;
  setFormData: (data: any) => void;
  onClose: () => void;
  onSave: (e: React.FormEvent) => void;
  onImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onGlbUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const ProductForm: React.FC<ProductFormProps> = ({
  editingProduct,
  categories,
  formData,
  setFormData,
  onClose,
  onSave,
  onImageUpload,
  onGlbUpload,
}) => {
  const getCategoryName = (id: any) => {
    if (!id || id === 0) return "No Category";
    const cat = categories.find((c) => String(c.id) === String(id));
    return cat ? cat.name : "Unknown Category";
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" onClick={onClose}>
          <FaArrowLeft />
        </Button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {editingProduct ? "Edit Product" : "Add New Product"}
          </h1>
          <p className="text-slate-500 mt-1">
            Fill in the details for your menu item. Click save when you're done.
          </p>
        </div>
      </div>
      
      <Card>
        <CardContent className="p-6">
          <form onSubmit={onSave} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Product Name</Label>
                <Input
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="category">Category</Label>
                <Select 
                  value={formData.category_id ? String(formData.category_id) : ""} 
                  onValueChange={(val) => setFormData({ ...formData, category_id: parseInt(val || "0") })}
                >
                  <SelectTrigger id="category">
                    <SelectValue placeholder="Select a category">
                      {formData.category_id ? getCategoryName(formData.category_id) : undefined}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((c) => (
                      <SelectItem key={c.id} value={String(c.id)}>
                        {c.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="price">Price</Label>
                <div className="flex">
                  <div className="flex items-center justify-center px-4 border border-r-0 rounded-l-md bg-slate-50 text-slate-500 font-medium">
                    TND
                  </div>
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    className="rounded-l-none"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  />
                </div>
              </div>

              <div className="flex flex-col justify-end pb-2">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="active"
                    checked={formData.is_active}
                    onCheckedChange={(checked) => setFormData({ ...formData, is_active: checked as boolean })}
                  />
                  <Label htmlFor="active" className="font-medium cursor-pointer">
                    Active (Visible on Menu)
                  </Label>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 border rounded-md bg-slate-50/50">
              <div className="grid gap-2">
                <Label htmlFor="image">Image Upload</Label>
                <Input
                  id="image"
                  type="file"
                  accept="image/*"
                  onChange={onImageUpload}
                />
                <p className="text-[0.8rem] text-slate-500">
                  Upload an image file from your device.
                </p>
                {formData.link && (
                  <div className="mt-2 h-20 w-32 rounded-md border overflow-hidden relative bg-white">
                    <img src={formData.link} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>

              <div className="grid gap-2">
                <Label htmlFor="glb">3D Model (GLB File)</Label>
                <Input
                  id="glb"
                  type="file"
                  accept=".glb, .gltf, model/gltf-binary"
                  onChange={onGlbUpload}
                />
                <p className="text-[0.8rem] text-slate-500">
                  Upload a 3D model locally.
                </p>
                {formData.item_name_on_bucket && (
                   <div className="mt-1 text-xs text-green-600 font-semibold flex items-center gap-1"><FaCube /> Model Loaded in State</div>
                )}
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="desc">Description</Label>
              <Textarea
                id="desc"
                placeholder="Ingredients, dietary details..."
                className="h-24 resize-none"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>

            <div className="flex justify-end gap-2 mt-6 pt-6 border-t">
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit">
                {editingProduct ? "Save Changes" : "Create Product"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};
