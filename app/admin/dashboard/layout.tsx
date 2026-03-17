"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FaChartPie, FaList, FaBoxes, FaSignOutAlt, FaBars, FaTimes, FaUser } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [settings, setSettings] = useState<{ restaurant_name: string; logo_url: string }>({
    restaurant_name: "TikTak",
    logo_url: "",
  });
  const supabase = createClient();

  useEffect(() => {
    setIsClient(true);
    
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push("/admin/login");
      }
    };
    
    const fetchSettings = async () => {
      const { data } = await supabase.from("settings").select("restaurant_name, logo_url").maybeSingle();
      if (data) {
        setSettings({
          restaurant_name: data.restaurant_name || "TikTak",
          logo_url: data.logo_url || "",
        });
      }
    };

    checkUser();
    fetchSettings();
  }, [router, supabase]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/admin/login");
  };

  const navLinks = [
    { href: "/admin/dashboard", icon: FaChartPie, label: "Statistics" },
    { href: "/admin/dashboard/categories", icon: FaList, label: "Categories" },
    { href: "/admin/dashboard/products", icon: FaBoxes, label: "Products" },
    { href: "/admin/dashboard/profile", icon: FaUser, label: "Profile" },
  ];

  return (
    <div className="flex w-full h-full bg-slate-50 relative overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 z-50 h-full w-72 bg-white border-r transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="flex items-center justify-between px-6 py-6 border-b">
            <div className="flex items-center gap-3">
              {settings.logo_url ? (
                <img src={settings.logo_url} alt="Logo" className="w-10 h-10 rounded-full border bg-white object-contain p-1" />
              ) : (
                <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-white font-bold text-xl">
                  {settings.restaurant_name ? settings.restaurant_name[0].toUpperCase() : "T"}
                </div>
              )}
              <div>
                <h2 className="text-lg font-bold text-slate-900">{settings.restaurant_name} Admin</h2>
                <p className="text-xs text-slate-500">Management Panel</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSidebarOpen(false)}>
              <FaTimes />
            </Button>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-md transition-colors ${
                    active 
                      ? "bg-slate-900 text-white font-medium" 
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 font-medium"
                  }`}
                >
                  <link.icon className="text-lg" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Sidebar Footer */}
          <div className="p-4 border-t">
            <Button
              variant="ghost"
              className="w-full justify-start gap-3 text-red-600 hover:text-red-700 hover:bg-red-50"
              onClick={handleLogout}
            >
              <FaSignOutAlt className="text-lg" />
              <span>Logout</span>
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full overflow-hidden w-full lg:pl-72">
        {/* Mobile Header */}
        <header className="lg:hidden h-16 bg-white border-b flex items-center px-4 shrink-0">
          <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(true)}>
            <FaBars className="text-xl" />
          </Button>
          <span className="ml-4 font-bold text-lg">{settings.restaurant_name} Admin</span>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
