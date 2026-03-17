"use client";

import React, { useEffect, useState } from "react";
import { menuItems, categories } from "./data";
import { FaInstagram, FaFacebook, FaGoogle, FaArrowLeft, FaArrowRight } from "react-icons/fa";

type Language = "pt" | "en" | "fr" | "it" | "de" | "es";

const languageMap: Record<Language, string> = {
  pt: "Português",
  en: "English",
  fr: "French",
  it: "Italian",
  de: "German",
  es: "Spanish",
};

export default function Home() {
  const [currentLang, setCurrentLang] = useState<Language>("pt");
  const [bannerImage, setBannerImage] = useState("/static/menu/Banner2.gif");

  const [view, setView] = useState<"categories" | "items">("categories");
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [activeCategoryName, setActiveCategoryName] = useState<string | null>(null);
  const [parentCategoryName, setParentCategoryName] = useState<string | null>(null);

  useEffect(() => {
    // Read language from URL path as previously done
    const match = window.location.pathname.match(/^\/([a-z]{2})\//);
    if (match && languageMap[match[1] as Language]) {
      setCurrentLang(match[1] as Language);
    } else {
      // Basic cookie fallback
      const cookieLang = document.cookie
        .split("; ")
        .find((row) => row.startsWith("lang="))
        ?.split("=")[1];
      if (cookieLang && languageMap[cookieLang as Language]) {
        setCurrentLang(cookieLang as Language);
      }
    }

    // Load Banner Image (API simulation from original HTML)
    fetch(`/api/clients/X2z16v/models/`)
      .then((res) => res.json())
      .then((data) => {
        if (data.image) setBannerImage(data.image);
      })
      .catch((err) => console.log('Banner simulated load info: API not yet returning image.'));
  }, []);

  const setLanguage = (lang: Language) => {
    setCurrentLang(lang);
    document.cookie = `lang=${lang}; path=/`;
  };

  const loadCategory = (categoryId: string, categoryName: string, parentCategory: string | null = null) => {
    setActiveCategoryId(categoryId);
    setActiveCategoryName(categoryName);
    setParentCategoryName(parentCategory);
    setView("items");
  };

  const loadSubcategories = (categoryId: string, categoryName: string) => {
    // For simplicity, just acts like a category in this implementation
    loadCategory(categoryId, categoryName);
  };

  const goBack = () => {
    setView("categories");
    setActiveCategoryId(null);
    setActiveCategoryName(null);
    setParentCategoryName(null);
  };

  const handleItemClick = async (item: any) => {
    if (item.item_nameOnBucket) {
      const url = new URL(window.location.origin);
      try {
        const responseSplat = await fetch(`https://clients.3dishviewer.app/X2z16v/${item.item_nameOnBucket}.splat`, { method: "HEAD" });
        const isSplat = responseSplat.ok;
        const responseGlb = await fetch(`https://clients.3dishviewer.app/X2z16v/${item.item_nameOnBucket}.glb`, { method: "HEAD" });
        const isGlb = responseGlb.ok;
        const isImage = !isSplat && !isGlb;

        if (isGlb) {
          url.pathname = "/dishviewer/";
          url.searchParams.append("item_id", item.id);
          url.searchParams.append("restaurant", "X2z16v");
          url.searchParams.append("item_nameOnBucket", item.item_nameOnBucket);
          url.searchParams.set("isImage", "false");
        } else if (isSplat || isImage) {
          url.pathname = "/gaussian/";
          url.searchParams.append("item_id", item.id);
          url.searchParams.append("restaurantCode", "X2z16v");
          url.searchParams.set("item_nameOnBucket", item.item_nameOnBucket);
          url.searchParams.set("isImage", String(isImage));
        }
        window.location.href = url.toString();
      } catch (err) {
        console.error("Network error resolving links", err);
      }
    } else if (item.link) {
      const url = new URL(item.link, window.location.origin);
      url.searchParams.append("item_id", item.id);
      url.searchParams.append("ar", "False");
      window.location.href = url.toString();
    }
  };

  return (
    <>
      <div className="flex-none">
        <div id="restaurantBanner" className="banner-container relative">
          <img
            id="bannerImage"
            src={bannerImage}
            alt="Restaurant Banner"
            className="w-full h-48 object-cover"
          />
          <div className="dropdown dropdown-end absolute top-2 right-2">
            <button
              tabIndex={0}
              className="btn btn-ghost bg-black/70 hover:bg-black/50 text-white backdrop-blur-sm"
              id="languageButton"
            >
              {languageMap[currentLang]}
            </button>
            <ul tabIndex={0} className="dropdown-content menu p-2 shadow bg-base-100 rounded-box w-52 z-[100]">
              {(Object.keys(languageMap) as Language[]).map((lang) => (
                <li key={lang}>
                  <a onClick={() => setLanguage(lang)}>{languageMap[lang]}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div id="restaurantName" className="text-2xl mt-4 ml-4 mb-1 font-bold text-gray-800">TikTak</div>
        <div id="socialMediaButtons" className="flex justify-start gap-6 ml-4 mb-2">
          <a href="https://www.instagram.com/tik_tak_ericeira/" target="_blank" rel="noreferrer" className="btn btn-circle">
            <FaInstagram className="text-2xl" style={{ color: "#E1306C" }} />
          </a>
          <a href="https://www.facebook.com/tiktakericeira/" target="_blank" rel="noreferrer" className="btn btn-circle">
            <FaFacebook className="text-2xl" style={{ color: "#4267B2" }} />
          </a>
          <a href="https://g.co/kgs/zRGpTU6" target="_blank" rel="noreferrer" className="btn btn-circle">
            <FaGoogle className="text-2xl" style={{ color: "#DB4437" }} />
          </a>
        </div>

        {view === "items" && (
          <div id="navbarBreadcrumbs" className="navbar bg-base-100 shadow-sm">
            <div className="flex items-center gap-2">
              <button onClick={goBack} className="btn btn-ghost btn-sm">
                <FaArrowLeft className="text-xl" />
              </button>
              <div className="breadcrumbs text-sm">
                <ul id="breadcrumbs">
                  {parentCategoryName && (
                    <li><button className="btn btn-ghost text-sm">{parentCategoryName}</button></li>
                  )}
                  <li><button className="btn btn-ghost text-sm">{activeCategoryName}</button></li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto">
        <ul id="content-list" className="list bg-base-100 rounded-box shadow-md m-2 p-0">
          {view === "categories" ? (
            <>
              <li className="p-4 pb-2 text-xs opacity-60 tracking-wide">Categories</li>
              {/* Using original categories loaded via JS loop or hardcoded ones based on original */}
              {[
                { id: "803", name: "Couvert" },
                { id: "15", name: "Entradas" },
                { id: "4", name: "Saladas" },
                { id: "9", name: "Vegetariano" },
                { id: "2", name: "Carne" },
                { id: "3", name: "Peixe" },
                { id: "16", name: "Criança" },
                { id: "33", name: "Sobremesas" },
                { id: "77", name: "Fruta" },
                { id: "233", name: "Bebidas" },
                { id: "811", name: "ESPUMANTES /CHAMPAGNE" },
                { id: "335", name: "Vinhos", isSub: true },
                { id: "807", name: "RHUM /VODKA/GIN" },
                { id: "808", name: "P0RTOS/LICORES" },
                { id: "809", name: "BRANDY'S/ AGUARDENTES" },
                { id: "810", name: "WHISKY" },
              ].map((cat) => (
                <li
                  key={cat.id}
                  className="list-row flex items-center justify-between cursor-pointer p-4 hover:bg-base-200 transition-colors"
                  onClick={() => cat.isSub ? loadSubcategories(cat.id, cat.name) : loadCategory(cat.id, cat.name)}
                >
                  <div className="flex items-center gap-4">
                    <img src="/static/menu/categoryIcons/fork-and-knife.png" className="w-8 h-8 text-neutral" alt="icon" />
                    <div>
                      <div className="text-lg">{cat.name}</div>
                    </div>
                  </div>
                  <FaArrowRight className="text-2xl text-neutral-content" />
                </li>
              ))}
            </>
          ) : (
            <>
              <li className="p-4 pb-2 text-xs opacity-60 tracking-wide">{activeCategoryName}</li>
              {menuItems
                .filter((item: any) => String(item.category_id) === String(activeCategoryId) && item.is_active)
                .map((item: any) => {
                  let linkDishImage = "";
                  
                  if (item.link) {
                    try {
                      const url = new URL(item.link, typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000');
                      const restaurantName = url.searchParams.get("restaurant");
                      const name = url.searchParams.get("name");

                      if (restaurantName && name) {
                          if (item.link.includes("gaussian")) {
                              linkDishImage = `https://${restaurantName}.3dishviewer.app/${name}.png`;
                          } else if (item.link.includes("dishviewer")) {
                              linkDishImage = `https://${restaurantName}.3dishviewer.app/${name}.webp`;
                          }
                      }
                    } catch (e) {}
                  }

                  if (item.item_nameOnBucket) {
                      linkDishImage = `https://clients.3dishviewer.app/X2z16v/${item.item_nameOnBucket}.png`;
                  }

                  return (
                    <li
                      key={item.id}
                      className="list-row flex flex-row items-center justify-between cursor-pointer pt-4 pb-4 px-4 hover:bg-base-200 border-b border-base-200 last:border-0"
                      onClick={() => handleItemClick(item)}
                    >
                      <div className="flex items-center gap-1 w-full justify-between">
                        <div className="flex-1 pr-4">
                          <div className="text-base text-gray-800 font-bold">{item.name}</div>
                          <div className="text-sm text-gray-500 mt-1">{item.description ? item.description : "\u00A0"}</div>
                          <div className="text-sm text-gray-800 font-semibold mt-1">{item.price == 0 ? "" : item.currency + " " + item.price}</div>
                          {item.allergens && item.allergens.length > 0 && (
                            <div className="allergenRow flex flex-wrap gap-2 mt-2">
                              {item.allergens.map((allergen: any, idx: number) => (
                                <div key={idx} className="tooltip tooltip-top" data-tip={allergen.name} onClick={(e) => e.stopPropagation()}>
                                  <img className="w-6 aspect-square object-contain z-50" src={allergen.link} alt={allergen.name} />
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                        {linkDishImage ? (
                          <img
                            src={linkDishImage}
                            className="w-24 h-24 object-cover rounded-lg shrink-0"
                            style={{ backgroundColor: "rgb(255, 255, 255)" }}
                            alt={item.name}
                          />
                        ) : (
                          <span className="w-24 h-24 shrink-0"></span> // Placeholder if no image to maintain layout if needed, though original had conditional rendering.
                        )}
                      </div>
                    </li>
                  );
                })}
              {menuItems.filter((item: any) => String(item.category_id) === String(activeCategoryId) && item.is_active).length === 0 && (
                <li className="p-8 text-center text-gray-500 italic">No items available in this category.</li>
              )}
            </>
          )}
        </ul>
      </div>
    </>
  );
}
