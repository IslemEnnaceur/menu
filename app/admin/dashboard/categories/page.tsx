"use client";

import { useState } from "react";
import { categories as initialCategories } from "@/app/data";
import { FaEdit, FaTrash, FaPlus, FaTimes } from "react-icons/fa";

type Category = typeof initialCategories[0];

export default function CategoriesCRUD() {
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  // Form State
  const [catName, setCatName] = useState("");
  const [catId, setCatId] = useState("");

  const handleOpenModal = (category: Category | null = null) => {
    if (category) {
      setEditingCategory(category);
      setCatName(category.foodcategory.name);
      setCatId(category.foodcategory.id.toString());
    } else {
      setEditingCategory(null);
      setCatName("");
      setCatId("");
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingCategory(null);
    setCatName("");
    setCatId("");
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    if (!catName || !catId) return;

    if (editingCategory) {
      // Update existing
      const updatedCats = categories.map((c) => {
        if (c.foodcategory.id === editingCategory.foodcategory.id) {
          return {
            ...c,
            foodcategory: { id: parseInt(catId), name: catName },
          };
        }
        return c;
      });
      setCategories(updatedCats);
    } else {
      // Add new
      const newCat: Category = {
        foodcategory: { id: parseInt(catId), name: catName },
        subcategories: [], // default empty
      };
      setCategories([...categories, newCat]);
    }

    handleCloseModal();
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this category?")) {
      setCategories(categories.filter((c) => c.foodcategory.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-base-content">Manage Categories</h1>
          <div className="text-sm breadcrumbs">
            <ul>
              <li><a>Admin</a></li>
              <li>Dashboard</li>
              <li>Categories</li>
            </ul>
          </div>
        </div>
        <button className="btn btn-primary" onClick={() => handleOpenModal()}>
          <FaPlus className="mr-2" /> Add Category
        </button>
      </div>

      <div className="card bg-base-100 shadow-xl">
        <div className="card-body p-0">
          <div className="overflow-x-auto">
            <table className="table table-zebra w-full">
              {/* head */}
              <thead className="bg-base-200">
                <tr>
                  <th>ID</th>
                  <th>Category Name</th>
                  <th>Subcategories Count</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.length > 0 ? (
                  categories.map((cat) => (
                    <tr key={cat.foodcategory.id} className="hover">
                      <td className="font-mono text-sm">{cat.foodcategory.id}</td>
                      <td className="font-semibold">{cat.foodcategory.name}</td>
                      <td>
                        <div className="badge badge-ghost">
                          {cat.subcategories?.length || 0}
                        </div>
                      </td>
                      <td className="text-right">
                        <div className="join">
                          <button
                            className="btn btn-sm btn-ghost join-item"
                            onClick={() => handleOpenModal(cat)}
                            title="Edit"
                          >
                            <FaEdit className="text-info text-lg" />
                          </button>
                          <button
                            className="btn btn-sm btn-ghost join-item"
                            onClick={() => handleDelete(cat.foodcategory.id)}
                            title="Delete"
                          >
                            <FaTrash className="text-error text-lg" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="text-center py-8 text-base-content/50">
                      No categories found. Start by adding one.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal using standard HTML dialog logic mapped to state for simplicity */}
      {isModalOpen && (
        <div className="modal modal-open bg-black/50 backdrop-blur-sm z-[9999]">
          <div className="modal-box relative">
            <button
              onClick={handleCloseModal}
              className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
            >
              <FaTimes />
            </button>
            <h3 className="font-bold text-lg mb-6">
              {editingCategory ? "Edit Category" : "Add New Category"}
            </h3>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Category ID</span>
                </label>
                <input
                  type="number"
                  required
                  placeholder="e.g. 15"
                  className="input input-bordered w-full"
                  value={catId}
                  onChange={(e) => setCatId(e.target.value)}
                  disabled={editingCategory !== null} // Usually shouldn't edit ID
                />
                {!editingCategory && (
                  <label className="label">
                    <span className="label-text-alt text-base-content/60">
                      Must be unique. Link IDs manually to existing item mapping.
                    </span>
                  </label>
                )}
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Category Name</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sobremesas"
                  className="input input-bordered w-full"
                  value={catName}
                  onChange={(e) => setCatName(e.target.value)}
                />
              </div>

              <div className="modal-action mt-6">
                <button type="button" className="btn" onClick={handleCloseModal}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingCategory ? "Save Changes" : "Create Category"}
                </button>
              </div>
            </form>
          </div>
          <label className="modal-backdrop" onClick={handleCloseModal}>Close</label>
        </div>
      )}
    </div>
  );
}
