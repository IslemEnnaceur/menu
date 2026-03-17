"use client";

import React from "react";
import { FaEdit, FaTrash, FaSearch, FaEye, FaEyeSlash, FaImage, FaCube } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";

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

interface ProductTableProps {
  products: Product[];
  categories: Category[];
  search: string;
  setSearch: (val: string) => void;
  filterCat: string;
  setFilterCat: (val: string) => void;
  loading: boolean;
  onEdit: (product: Product) => void;
  onDelete: (id: number) => void;
  onToggleVisibility: (product: Product) => void;
}

export const ProductTable: React.FC<ProductTableProps> = ({
  products,
  categories,
  search,
  setSearch,
  filterCat,
  setFilterCat,
  loading,
  onEdit,
  onDelete,
  onToggleVisibility,
}) => {
  const getCategoryName = (id: any) => {
    if (!id || id === 0) return "No Category";
    const cat = categories.find((c) => String(c.id) === String(id));
    return cat ? cat.name : "Unknown Category";
  };

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = filterCat === "all" || String(p.category_id) === filterCat;
    return matchesSearch && matchesCategory;
  });

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <Input
              placeholder="Search products..."
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Select value={filterCat} onValueChange={(val) => setFilterCat(val || "all")}>
            <SelectTrigger className="w-full sm:w-[250px]">
              <SelectValue placeholder="All Categories">
                {filterCat === "all" ? "All Categories" : getCategoryName(filterCat)}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((c) => (
                <SelectItem key={c.id} value={String(c.id)}>
                  {c.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="rounded-md border">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>Media</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center text-slate-500">
                    Loading products...
                  </TableCell>
                </TableRow>
              ) : filteredProducts.length > 0 ? (
                filteredProducts.slice(0, 50).map((prod) => (
                  <TableRow key={prod.id}>
                    <TableCell>
                      <div className="font-medium">{prod.name}</div>
                      <div className="text-xs text-slate-500 truncate max-w-[200px]">
                        {prod.description}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        {prod.link ? (
                          <div className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-blue-200" title="Image linked">
                            <FaImage /> IMG
                          </div>
                        ) : null}
                        {prod.item_name_on_bucket ? (
                          <div className="inline-flex items-center gap-1 bg-purple-50 text-purple-700 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-purple-200" title="3D Model linked">
                            <FaCube /> 3D
                          </div>
                        ) : null}
                        {!prod.link && !prod.item_name_on_bucket && (
                          <span className="text-slate-300">-</span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="font-mono">{prod.currency} {prod.price}</TableCell>
                    <TableCell>
                      <span className="inline-flex items-center bg-slate-100 text-slate-700 rounded-md px-2 py-1 text-xs font-medium">
                        {getCategoryName(prod.category_id)}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold cursor-pointer border hover:opacity-80 transition-opacity ${
                          prod.is_active 
                            ? "bg-green-50 text-green-700 border-green-200" 
                            : "bg-red-50 text-red-700 border-red-200"
                        }`}
                        onClick={() => onToggleVisibility(prod)}
                        title="Toggle Visibility"
                      >
                        {prod.is_active ? "Visible" : "Hidden"}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => onToggleVisibility(prod)}
                          title={prod.is_active ? "Hide Product" : "Show Product"}
                          className={`h-8 w-8 ${prod.is_active ? "text-amber-600 hover:text-amber-700 hover:bg-amber-50" : "text-green-600 hover:text-green-700 hover:bg-green-50"}`}
                        >
                          {prod.is_active ? <FaEyeSlash /> : <FaEye />}
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => onEdit(prod)}
                          title="Edit"
                          className="h-8 w-8 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                        >
                          <FaEdit />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => onDelete(prod.id)}
                          title="Delete"
                          className="h-8 w-8 text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <FaTrash />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center text-slate-500">
                    No products match your search.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
        {filteredProducts.length > 50 && (
          <div className="text-center mt-4 text-sm text-slate-500">
            Showing top 50 results. Use search to find specific items.
          </div>
        )}
      </CardContent>
    </Card>
  );
};
