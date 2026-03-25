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
import { CategoryTable } from "@/components/admin/CategoryTable";
import { CategoryForm } from "@/components/admin/CategoryForm";

type Category = {
  id: number;
  name: string;
  created_at?: string;
};

export default function CategoriesCRUD() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState<number | null>(null);

  // Form State
  const [catName, setCatName] = useState("");

  const supabase = createClient();

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("categories")
      .select("*")
      .order("id", { ascending: true });

    if (error) {
      console.error("Error fetching categories:", error);
    } else {
      setCategories(data || []);
    }
    setLoading(false);
  };

  const handleOpenForm = (category: Category | null = null) => {
    if (category) {
      setEditingCategory(category);
      setCatName(category.name);
    } else {
      setEditingCategory(null);
      setCatName("");
    }
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingCategory(null);
    setCatName("");
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!catName) return;

    if (editingCategory) {
      // Update existing
      const { error } = await supabase
        .from("categories")
        .update({ name: catName })
        .eq("id", editingCategory.id);

      if (error) {
        toast.error("Error updating category: " + error.message);
      } else {
        toast.success("Category updated successfully");
        await fetchCategories();
        handleCloseForm();
      }
    } else {
      // Add new
      const { error } = await supabase
        .from("categories")
        .insert([{ name: catName }]);

      if (error) {
        toast.error("Error creating category: " + error.message);
      } else {
        toast.success("Category created successfully");
        await fetchCategories();
        handleCloseForm();
      }
    }
  };

  const handleDelete = async (id: number) => {
    const { error } = await supabase.from("categories").delete().eq("id", id);
    if (error) {
      toast.error("Error deleting category: " + error.message);
    } else {
      toast.success("Category deleted successfully");
      await fetchCategories();
    }
    setDeleteConfirmOpen(false);
    setCategoryToDelete(null);
  };

  const confirmDelete = (id: number) => {
    setCategoryToDelete(id);
    setDeleteConfirmOpen(true);
  };

  if (isFormOpen) {
    return (
      <CategoryForm 
        editingCategory={editingCategory}
        catName={catName}
        setCatName={setCatName}
        onClose={handleCloseForm}
        onSave={handleSave}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Manage Categories</h1>
          <p className="text-slate-500 mt-1">Add, edit, or remove menu categories.</p>
        </div>
        <Button onClick={() => handleOpenForm()}>
          <FaPlus className="mr-2" /> Add Category
        </Button>
      </div>

      <CategoryTable 
        categories={categories}
        loading={loading}
        onEdit={handleOpenForm}
        onDelete={confirmDelete}
      />

      <AlertDialog open={deleteConfirmOpen} onOpenChange={setDeleteConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the category. Any products linked to this category might become unassigned.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={() => categoryToDelete && handleDelete(categoryToDelete)}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              Delete Category
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
