"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FaChartPie, FaList, FaBoxes, FaSignOutAlt, FaBars } from "react-icons/fa";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    // Simple auth check client-side
    const cookies = document.cookie;
    if (!cookies.includes("adminAuth=true")) {
      router.push("/admin/login");
    }
  }, [router]);

  const handleLogout = () => {
    document.cookie = "adminAuth=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    router.push("/admin/login");
  };

  if (!isClient) return null; // Prevent hydration mismatch

  return (
    <div className="drawer lg:drawer-open flex-1 h-full w-full bg-base-200">
      <input id="admin-drawer" type="checkbox" className="drawer-toggle" />
      
      {/* Page content */}
      <div className="drawer-content flex flex-col h-full overflow-hidden">
        {/* Mobile Navbar */}
        <div className="navbar bg-base-100 shadow-sm lg:hidden">
          <div className="flex-none">
            <label htmlFor="admin-drawer" aria-label="open sidebar" className="btn btn-square btn-ghost">
              <FaBars className="text-xl" />
            </label>
          </div>
          <div className="flex-1">
            <span className="text-lg font-bold">TikTak Admin</span>
          </div>
        </div>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          {children}
        </main>
      </div>

      {/* Sidebar */}
      <div className="drawer-side z-50">
        <label htmlFor="admin-drawer" aria-label="close sidebar" className="drawer-overlay"></label>
        <div className="menu p-4 w-72 min-h-full bg-base-100 text-base-content flex flex-col shadow-xl">
          {/* Sidebar Header */}
          <div className="flex items-center gap-3 px-4 py-6 mb-4 border-b border-base-200">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-content font-bold text-xl">
              T
            </div>
            <div>
              <h2 className="text-lg font-bold">TikTak Admin</h2>
              <p className="text-xs text-base-content/60">Management Panel</p>
            </div>
          </div>

          {/* Navigation Links */}
          <ul className="flex-1 space-y-2">
            <li>
              <Link
                href="/admin/dashboard"
                className={`flex gap-3 px-4 py-3 rounded-lg hover:bg-base-200 transition-colors ${
                  pathname === "/admin/dashboard" ? "bg-primary text-primary-content hover:bg-primary/90" : ""
                }`}
              >
                <FaChartPie className="text-lg" />
                <span className="font-medium">Statistics</span>
              </Link>
            </li>
            <li>
              <Link
                href="/admin/dashboard/categories"
                className={`flex gap-3 px-4 py-3 rounded-lg hover:bg-base-200 transition-colors ${
                  pathname === "/admin/dashboard/categories" ? "bg-primary text-primary-content hover:bg-primary/90" : ""
                }`}
              >
                <FaList className="text-lg" />
                <span className="font-medium">Categories</span>
              </Link>
            </li>
            <li>
              <Link
                href="/admin/dashboard/products"
                className={`flex gap-3 px-4 py-3 rounded-lg hover:bg-base-200 transition-colors ${
                  pathname === "/admin/dashboard/products" ? "bg-primary text-primary-content hover:bg-primary/90" : ""
                }`}
              >
                <FaBoxes className="text-lg" />
                <span className="font-medium">Products</span>
              </Link>
            </li>
          </ul>

          {/* Sidebar Footer */}
          <div className="mt-auto border-t border-base-200 pt-4">
            <button
              onClick={handleLogout}
              className="btn btn-ghost w-full justify-start gap-3 hover:bg-error/10 hover:text-error"
            >
              <FaSignOutAlt className="text-lg" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
