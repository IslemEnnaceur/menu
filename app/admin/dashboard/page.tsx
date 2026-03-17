"use client";

import { useEffect, useState } from "react";
import { menuItems, categories } from "@/app/data";
import { FaList, FaBoxes, FaCheckCircle, FaExclamationCircle } from "react-icons/fa";

export default function DashboardHome() {
  const [stats, setStats] = useState({
    totalCategories: 0,
    totalProducts: 0,
    activeProducts: 0,
    inactiveProducts: 0,
  });

  useEffect(() => {
    // Generate stats from local data.ts
    const totalCats = categories.length;
    let totalProds = 0;
    let activeProds = 0;
    let inactiveProds = 0;

    menuItems.forEach((item) => {
      totalProds++;
      if (item.is_active) {
        activeProds++;
      } else {
        inactiveProds++;
      }
    });

    setStats({
      totalCategories: totalCats,
      totalProducts: totalProds,
      activeProducts: activeProds,
      inactiveProducts: inactiveProds,
    });
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-base-content">Dashboard Overview</h1>
        <div className="text-sm breadcrumbs">
          <ul>
            <li><a>Admin</a></li>
            <li>Dashboard</li>
          </ul>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="stat bg-base-100 shadow rounded-box">
          <div className="stat-figure text-primary">
            <FaList className="text-3xl" />
          </div>
          <div className="stat-title">Total Categories</div>
          <div className="stat-value text-primary">{stats.totalCategories}</div>
          <div className="stat-desc">From data.ts source</div>
        </div>

        <div className="stat bg-base-100 shadow rounded-box">
          <div className="stat-figure text-secondary">
            <FaBoxes className="text-3xl" />
          </div>
          <div className="stat-title">Total Products</div>
          <div className="stat-value text-secondary">{stats.totalProducts}</div>
          <div className="stat-desc">Menu items overall</div>
        </div>

        <div className="stat bg-base-100 shadow rounded-box">
          <div className="stat-figure text-success">
            <FaCheckCircle className="text-3xl" />
          </div>
          <div className="stat-title">Active Products</div>
          <div className="stat-value text-success">{stats.activeProducts}</div>
          <div className="stat-desc">Currently visible on menu</div>
        </div>

        <div className="stat bg-base-100 shadow rounded-box">
          <div className="stat-figure text-error">
            <FaExclamationCircle className="text-3xl" />
          </div>
          <div className="stat-title">Inactive Products</div>
          <div className="stat-value text-error">{stats.inactiveProducts}</div>
          <div className="stat-desc">Hidden from frontend</div>
        </div>
      </div>

      {/* Recent Activity / Info */}
      <div className="card bg-base-100 shadow-xl mt-8">
        <div className="card-body">
          <h2 className="card-title text-xl mb-4">System Information</h2>
          <div className="overflow-x-auto">
            <table className="table w-full">
              <tbody>
                <tr>
                  <td className="font-semibold w-1/4">Environment</td>
                  <td><div className="badge badge-primary">Development</div></td>
                </tr>
                <tr>
                  <td className="font-semibold">Data Source</td>
                  <td><code>app/data.ts</code> (Static JSON Export)</td>
                </tr>
                <tr>
                  <td className="font-semibold">Frontend Framework</td>
                  <td>Next.js 14 / React 18</td>
                </tr>
                <tr>
                  <td className="font-semibold">CSS Utility</td>
                  <td>Tailwind CSS + DaisyUI</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-4 p-4 bg-warning/10 text-warning-content rounded-lg border border-warning/20">
            <strong>Note:</strong> Currently, the admin dashboard manipulates mock state data sourced from <code>data.ts</code>. Any changes made (Add/Edit/Delete) will persist only in standard React state during this session and will reset on page reload. Real persistence requires an integrated database backend!
          </div>
        </div>
      </div>
    </div>
  );
}
