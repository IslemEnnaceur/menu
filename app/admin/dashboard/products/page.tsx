"use client";

import { useState } from "react";
import { menuItems as initialProducts, categories } from "@/app/data";
import { FaEdit, FaTrash, FaPlus, FaTimes, FaSearch, FaEye, FaEyeSlash } from "react-icons/fa";

type Product = typeof initialProducts[0];

export default function ProductsCRUD() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("all");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    id: 0,
    name: "",
    price: "",
    currency: "€",
    description: "",
    category_id: 0,
    is_active: true,
    link: "",
    item_nameOnBucket: "",
  });

  const handleOpenModal = (product: Product | null = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        id: product.id,
        name: product.name,
        price: product.price,
        currency: product.currency,
        description: product.description || "",
        category_id: product.category_id,
        is_active: product.is_active,
        link: product.link || "",
        item_nameOnBucket: product.item_nameOnBucket || "",
      });
    } else {
      setEditingProduct(null);
      setFormData({
        id: Math.floor(Math.random() * 10000) + 5000, 
        name: "",
        price: "",
        currency: "€",
        description: "",
        category_id: categories.length > 0 ? categories[0].foodcategory.id : 0,
        is_active: true,
        link: "",
        item_nameOnBucket: "",
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name) return;

    if (editingProduct) {
      const updatedProds = products.map((p) =>
        p.id === editingProduct.id ? { ...p, ...formData } : p
      );
      setProducts(updatedProds);
    } else {
      setProducts([{ ...formData, link: null, item_nameOnBucket: "", allergens: [] } as any, ...products]);
    }

    handleCloseModal();
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this product?")) {
      setProducts(products.filter((p) => p.id !== id));
    }
  };

  const toggleVisibility = (id: number) => {
    setProducts(
      products.map((p) =>
        p.id === id ? { ...p, is_active: !p.is_active } : p
      )
    );
  };

  const getCategoryName = (id: number) => {
    const cat = categories.find((c) => c.foodcategory.id === id);
    if (!cat) {
      // Check subcategories
      for (const mainCat of categories) {
        if (mainCat.subcategories) {
          const sub = mainCat.subcategories.find((s) => s.foodcategory.id === id);
          if (sub) return sub.foodcategory.name;
        }
      }
      return "Unknown";
    }
    return cat.foodcategory.name;
  };

  // Filter products mapped to current state
  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = filterCat === "all" || String(p.category_id) === filterCat;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-base-content">Manage Products</h1>
          <div className="text-sm breadcrumbs">
            <ul>
              <li><a>Admin</a></li>
              <li>Dashboard</li>
              <li>Products</li>
            </ul>
          </div>
        </div>
        <button className="btn btn-primary" onClick={() => handleOpenModal()}>
          <FaPlus className="mr-2" /> Add Product
        </button>
      </div>

      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-4">
            <div className="form-control flex-1">
              <div className="input-group flex items-center bg-base-200 px-3 rounded-lg">
                <FaSearch className="text-base-content/50" />
                <input
                  type="text"
                  placeholder="Search products..."
                  className="input input-ghost w-full focus:bg-transparent"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>
            <select
              className="select select-bordered"
              value={filterCat}
              onChange={(e) => setFilterCat(e.target.value)}
            >
              <option value="all">All Categories</option>
              {categories.map((c) => (
                <option key={c.foodcategory.id} value={c.foodcategory.id}>
                  {c.foodcategory.name}
                </option>
              ))}
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="table w-full">
              <thead className="bg-base-200">
                <tr>
                  <th>Product</th>
                  <th>Media</th>
                  <th>Price</th>
                  <th>Category</th>
                  <th>Status</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.slice(0, 50).map((prod) => ( // Paginate to 50 for performance mapping locally
                  <tr key={prod.id} className="hover">
                    <td>
                      <div className="font-bold">{prod.name}</div>
                      <div className="text-sm opacity-50 truncate max-w-[200px]">
                        {prod.description}
                      </div>
                    </td>
                    <td>
                      <div className="text-xs space-y-1">
                        {prod.link ? (
                          <div className="badge badge-outline badge-primary badge-sm">img</div>
                        ) : null}
                        {prod.item_nameOnBucket ? (
                          <div className="badge badge-outline badge-secondary badge-sm ml-1">3D</div>
                        ) : null}
                        {!prod.link && !prod.item_nameOnBucket && (
                          <span className="opacity-30">-</span>
                        )}
                      </div>
                    </td>
                    <td className="font-mono">{prod.currency} {prod.price}</td>
                    <td>
                      <div className="badge badge-ghost badge-sm">
                        {getCategoryName(prod.category_id)}
                      </div>
                    </td>
                    <td>
                      <div
                        className={`badge ${prod.is_active ? "badge-success" : "badge-error"} badge-outline cursor-pointer`}
                        onClick={() => toggleVisibility(prod.id)}
                        title="Toggle Visibility"
                      >
                        {prod.is_active ? "Visible" : "Hidden"}
                      </div>
                    </td>
                    <td className="text-right">
                      <div className="join">
                        <button
                          className="btn btn-sm btn-ghost join-item"
                          onClick={() => toggleVisibility(prod.id)}
                          title={prod.is_active ? "Hide Product" : "Show Product"}
                        >
                          {prod.is_active ? (
                            <FaEyeSlash className="text-warning text-lg" />
                          ) : (
                            <FaEye className="text-success text-lg" />
                          )}
                        </button>
                        <button
                          className="btn btn-sm btn-ghost join-item"
                          onClick={() => handleOpenModal(prod)}
                          title="Edit"
                        >
                          <FaEdit className="text-info text-lg" />
                        </button>
                        <button
                          className="btn btn-sm btn-ghost join-item"
                          onClick={() => handleDelete(prod.id)}
                          title="Delete"
                        >
                          <FaTrash className="text-error text-lg" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredProducts.length === 0 && (
                  <tr>
                    <td colSpan={5} className="text-center py-8 opacity-50">
                      No products match your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
            {filteredProducts.length > 50 && (
              <div className="text-center p-4 text-sm opacity-50 border-t border-base-200">
                Showing top 50 results. Use search to find specific items.
              </div>
            )}
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="modal modal-open bg-black/50 backdrop-blur-sm z-[9999]">
          <div className="modal-box w-11/12 max-w-3xl relative">
            <button
              onClick={handleCloseModal}
              className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
            >
              <FaTimes />
            </button>
            <h3 className="font-bold text-lg mb-6">
              {editingProduct ? "Edit Product" : "Add New Product"}
            </h3>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">Product Name</span>
                  </label>
                  <input
                    type="text"
                    required
                    className="input input-bordered w-full"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">Category</span>
                  </label>
                  <select
                    className="select select-bordered"
                    value={formData.category_id}
                    onChange={(e) => setFormData({ ...formData, category_id: parseInt(e.target.value) })}
                  >
                    {categories.map((c) => (
                      <option key={c.foodcategory.id} value={c.foodcategory.id}>
                        {c.foodcategory.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">Price</span>
                  </label>
                  <div className="join w-full flex">
                    <div className="join-item bg-base-200 flex items-center justify-center px-4 border border-base-300 font-bold">
                      €
                    </div>
                    <input
                      type="number"
                      step="0.01"
                      className="input input-bordered join-item flex-1"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-control">
                  <label className="label cursor-pointer justify-start gap-4 h-full pt-8">
                    <span className="label-text font-medium">Active (Visible)</span> 
                    <input
                      type="checkbox"
                      className="toggle toggle-success"
                      checked={formData.is_active}
                      onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                    />
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">Image Link</span>
                  </label>
                  <input
                    type="text"
                    placeholder="https://.../image.png"
                    className="input input-bordered w-full"
                    value={formData.link || ""}
                    onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                  />
                  <label className="label">
                    <span className="label-text-alt text-base-content/60">Optional direct link to an image.</span>
                  </label>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">3D Model (GLB Name)</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. delicious_pizza"
                    className="input input-bordered w-full"
                    value={formData.item_nameOnBucket || ""}
                    onChange={(e) => setFormData({ ...formData, item_nameOnBucket: e.target.value })}
                  />
                  <label className="label">
                    <span className="label-text-alt text-base-content/60">The bucket ID name for the GLB/Splat.</span>
                  </label>
                </div>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Description</span>
                </label>
                <textarea
                  className="textarea textarea-bordered h-24"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Ingredients, details..."
                />
              </div>

              <div className="modal-action mt-6">
                <button type="button" className="btn" onClick={handleCloseModal}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingProduct ? "Save Changes" : "Create Product"}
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
