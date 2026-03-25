"use client";

export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { FaList, FaBoxes, FaCheckCircle, FaExclamationCircle } from "react-icons/fa";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function DashboardHome() {
  const [stats, setStats] = useState({
    totalCategories: 0,
    totalProducts: 0,
    activeProducts: 0,
    inactiveProducts: 0,
  });
  const [loading, setLoading] = useState(true);

  const supabase = createClient();

  useEffect(() => {
    async function fetchStats() {
      setLoading(true);
      const [cats, prods] = await Promise.all([
        supabase.from("categories").select("*", { count: "exact", head: true }),
        supabase.from("menu_items").select("*")
      ]);

      const totalCats = cats.count || 0;
      const allProds = prods.data || [];
      const active = allProds.filter(p => p.is_active).length;

      setStats({
        totalCategories: totalCats,
        totalProducts: allProds.length,
        activeProducts: active,
        inactiveProducts: allProds.length - active,
      });
      setLoading(false);
    }

    fetchStats();
  }, [supabase]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
        <p className="text-slate-500 mt-1">Manage your TikTak menu inventory.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Total Categories</CardTitle>
            <FaList className="text-slate-400 w-4 h-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{loading ? "..." : stats.totalCategories}</div>
            <p className="text-xs text-slate-400 mt-1">Live from Supabase</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Total Products</CardTitle>
            <FaBoxes className="text-slate-400 w-4 h-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{loading ? "..." : stats.totalProducts}</div>
            <p className="text-xs text-slate-400 mt-1">Menu items overall</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Active Products</CardTitle>
            <FaCheckCircle className="text-green-500 w-4 h-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{loading ? "..." : stats.activeProducts}</div>
            <p className="text-xs text-slate-400 mt-1">Currently visible on menu</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Inactive Products</CardTitle>
            <FaExclamationCircle className="text-red-500 w-4 h-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{loading ? "..." : stats.inactiveProducts}</div>
            <p className="text-xs text-slate-400 mt-1">Hidden from frontend</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity / Info */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>System Information</CardTitle>
          <CardDescription>Details about the current environment configuration.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pb-4">
              <div>
                <dt className="text-sm font-medium text-slate-500">Environment</dt>
                <dd className="mt-1 text-sm font-semibold bg-green-900 text-white w-max px-2 py-0.5 rounded-full">Supabase Live</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-slate-500">Data Source</dt>
                <dd className="mt-1 text-sm font-mono bg-slate-100 w-max px-2 py-0.5 rounded">PostgreSQL (Supabase)</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-slate-500">Frontend</dt>
                <dd className="mt-1 text-sm">Next.js 14+ / React 18 / Turbopack</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-slate-500">Design System</dt>
                <dd className="mt-1 text-sm">Shadcn UI (Tailwind v4)</dd>
              </div>
            </div>
            
            <div className="rounded-lg bg-blue-50 border border-blue-200 p-4 relative">
              <h3 className="text-sm font-medium text-blue-800">Persistence Enabled</h3>
              <div className="mt-2 text-sm text-blue-700">
                <p>All changes made in the Categories and Products sections are now persisted directly to your Supabase PostgreSQL database. Authentication and RLS policies ensure secure access management.</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
