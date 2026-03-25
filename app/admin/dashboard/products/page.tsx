"use client";

export const dynamic = "force-dynamic";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { FaPlus } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { ProductTable } from "@/components/admin/ProductTable";
import { ProductForm } from "@/components/admin/ProductForm";

type Product = {
  id: number;
  name: string;
  price: string | number;
  currency: string;
  description: string;
  category_id: number;
  is_active: boolean;
  link: string | null;
  item_name_on_bucket: string | null;
};

type Category = {
  id: number;
  name: string;
};

export default function ProductsCRUD() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("all");
  const [loading, setLoading] = useState(true);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<number | null>(null);

  const supabase = createClient();

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    currency: "TND",
    description: "",
    category_id: 0,
    is_active: true,
    link: "",
    item_name_on_bucket: "",
  });

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    setLoading(true);
    const [prodsRes, catsRes] = await Promise.all([
      supabase.from("menu_items").select("*").order("name"),
      supabase.from("categories").select("id, name").order("name")
    ]);

    if (prodsRes.data) setProducts(prodsRes.data);
    if (catsRes.data) {
       setCategories(catsRes.data);
    }
    setLoading(false);
  };

  const handleOpenForm = (product: Product | null = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        price: String(product.price),
        currency: product.currency,
        description: product.description || "",
        category_id: product.category_id,
        is_active: product.is_active,
        link: product.link || "",
        item_name_on_bucket: product.item_name_on_bucket || "",
      });
    } else {
      setEditingProduct(null);
      setFormData({
        name: "",
        price: "",
        currency: "TND",
        description: "",
        category_id: categories.length > 0 ? categories[0].id : 0,
        is_active: true,
        link: "",
        item_name_on_bucket: "",
      });
    }
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingProduct(null);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData({ ...formData, link: reader.result as string });
    };
    reader.readAsDataURL(file);
  };

  const handleGlbUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData({ ...formData, item_name_on_bucket: reader.result as string });
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name) return;

    const payload = {
      ...formData,
      price: parseFloat(formData.price) || 0,
      category_id: formData.category_id || (categories.length > 0 ? categories[0].id : null)
    };

    if (editingProduct) {
      const { error } = await supabase
        .from("menu_items")
        .update(payload)
        .eq("id", editingProduct.id);
      
      if (error) toast.error(error.message);
      else {
        toast.success("Product updated successfully");
        await fetchInitialData();
        handleCloseForm();
      }
    } else {
      const { error } = await supabase
        .from("menu_items")
        .insert([payload]);
      
      if (error) toast.error(error.message);
      else {
        toast.success("Product created successfully");
        await fetchInitialData();
        handleCloseForm();
      }
    }
  };

  const handleDelete = async (id: number) => {
    const { error } = await supabase.from("menu_items").delete().eq("id", id);
    if (error) toast.error(error.message);
    else {
      toast.success("Product deleted successfully");
      await fetchInitialData();
    }
    setDeleteConfirmOpen(false);
    setProductToDelete(null);
  };

  const confirmDelete = (id: number) => {
    setProductToDelete(id);
    setDeleteConfirmOpen(true);
  };

  const toggleVisibility = async (product: Product) => {
    const { error } = await supabase
      .from("menu_items")
      .update({ is_active: !product.is_active })
      .eq("id", product.id);
    
    if (error) toast.error(error.message);
    else {
      toast.info(product.is_active ? "Product hidden" : "Product visible");
      await fetchInitialData();
    }
  };

  if (isFormOpen) {
    return (
      <ProductForm 
        editingProduct={editingProduct}
        categories={categories}
        formData={formData}
        setFormData={setFormData}
        onClose={handleCloseForm}
        onSave={handleSave}
        onImageUpload={handleImageUpload}
        onGlbUpload={handleGlbUpload}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Manage Products</h1>
          <p className="text-slate-500 mt-1">Add, edit, or remove items from your menu.</p>
        </div>
        <Button onClick={() => handleOpenForm()}>
          <FaPlus className="mr-2" /> Add Product
        </Button>
      </div>

      <ProductTable 
        products={products}
        categories={categories}
        search={search}
        setSearch={setSearch}
        filterCat={filterCat}
        setFilterCat={setFilterCat}
        loading={loading}
        onEdit={handleOpenForm}
        onDelete={confirmDelete}
        onToggleVisibility={toggleVisibility}
      />

      <AlertDialog open={deleteConfirmOpen} onOpenChange={setDeleteConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the product from your menu.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={() => productToDelete && handleDelete(productToDelete)}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              Delete Product
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
