"use client";

export const dynamic = "force-dynamic";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { FaSave, FaImage, FaVideo, FaInstagram, FaFacebook } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { CropModal } from "@/components/profile/crop-modal";

interface ProfileSettings {
  id: number | null;
  restaurant_name: string;
  logo_url: string;
  banner_url: string;
  banner_type: string;
  instagram_url: string;
  facebook_url: string;
}

export default function ProfilePage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState<ProfileSettings>({
    id: null,
    restaurant_name: "",
    logo_url: "",
    banner_url: "",
    banner_type: "image",
    instagram_url: "",
    facebook_url: "",
  });
  const [isCropModalOpen, setIsCropModalOpen] = useState(false);
  const [tempImage, setTempImage] = useState<string>("");

  const supabase = createClient();

  useEffect(() => {
    async function fetchSettings() {
      setLoading(true);
      const { data, error } = await supabase
        .from("settings")
        .select("*")
        .maybeSingle();

      if (error) {
        console.error("Error fetching settings:", error);
      } else if (data) {
        setSettings({
          id: data.id,
          restaurant_name: data.restaurant_name || "",
          logo_url: data.logo_url || "",
          banner_url: data.banner_url || "",
          banner_type: data.banner_type || "image",
          instagram_url: data.instagram_url || "",
          facebook_url: data.facebook_url || "",
        });
      }
      setLoading(false);
    }

    fetchSettings();
  }, [supabase]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, field: "logo_url" | "banner_url") => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      if (field === "banner_url" && settings.banner_type === "image") {
        setTempImage(result);
        setIsCropModalOpen(true);
      } else {
        setSettings(prev => ({ ...prev, [field]: result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCropComplete = (croppedImage: string) => {
    setSettings(prev => ({ ...prev, banner_url: croppedImage }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const { id, ...updateData } = settings;

    let res;
    if (id) {
      res = await supabase
        .from("settings")
        .update(updateData)
        .eq("id", id);
    } else {
      res = await supabase
        .from("settings")
        .insert([updateData]);
    }

    if (res.error) {
      console.error("Error saving settings:", res.error);
      toast.error("Error saving settings: " + res.error.message);
    } else {
      toast.success("Settings saved successfully!");
      // If we inserted, fetch to get the ID
      if (!id) {
        const { data } = await supabase.from("settings").select("id").maybeSingle();
        if (data) setSettings(prev => ({ ...prev, id: data.id }));
      }
    }
    setSaving(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full text-slate-500">
        Loading settings...
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Restaurant Profile</h1>
        <p className="text-slate-500 mt-1">Customize your public menu appearance and social links.</p>
      </div>

      <form onSubmit={handleSave} className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>General Information</CardTitle>
                <CardDescription>Basic details about your restaurant.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="restaurantName">Restaurant Name</Label>
                  <Input
                    id="restaurantName"
                    value={settings.restaurant_name}
                    onChange={(e) => setSettings({ ...settings, restaurant_name: e.target.value })}
                    placeholder="e.g. TikTak Ericeira"
                    required
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Banner & Media</CardTitle>
                <CardDescription>Hero section visibility on the menu page.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-2">
                  <Label>Banner Type</Label>
                  <Select 
                    value={settings.banner_type || "image"} 
                    onValueChange={(val) => setSettings({ ...settings, banner_type: val || "image" })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="image">Static Image</SelectItem>
                      <SelectItem value="video">Background Video</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="bannerFile">Upload new {settings.banner_type}</Label>
                  <div className="flex items-center gap-4">
                    <Input
                      id="bannerFile"
                      type="file"
                      accept={settings.banner_type === "image" ? "image/*" : "video/*"}
                      onChange={(e) => handleFileUpload(e, "banner_url")}
                      className="flex-1"
                    />
                    {settings.banner_type === "image" ? <FaImage className="text-xl text-slate-400" /> : <FaVideo className="text-xl text-slate-400" />}
                  </div>
                </div>

                {settings.banner_url && (
                  <div className="aspect-video w-full rounded-lg border overflow-hidden bg-slate-100 relative group">
                    {settings.banner_type === "image" ? (
                      <img src={settings.banner_url} alt="Banner Preview" className="w-full h-full object-cover" />
                    ) : (
                      <video src={settings.banner_url} className="w-full h-full object-cover" autoPlay muted loop />
                    )}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                      <p className="text-white text-sm font-medium">Banner Preview</p>
                      {settings.banner_type === "image" && (
                        <Button 
                          type="button" 
                          variant="secondary" 
                          size="sm"
                          onClick={() => {
                            setTempImage(settings.banner_url);
                            setIsCropModalOpen(true);
                          }}
                        >
                          Crop Image
                        </Button>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Social Media</CardTitle>
                <CardDescription>Links appearing in your menu footer.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="instagram" className="flex items-center gap-2">
                    <FaInstagram className="text-[#E1306C]" /> Instagram URL
                  </Label>
                  <Input
                    id="instagram"
                    value={settings.instagram_url}
                    onChange={(e) => setSettings({ ...settings, instagram_url: e.target.value })}
                    placeholder="https://instagram.com/..."
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="facebook" className="flex items-center gap-2">
                    <FaFacebook className="text-[#1877F2]" /> Facebook URL
                  </Label>
                  <Input
                    id="facebook"
                    value={settings.facebook_url}
                    onChange={(e) => setSettings({ ...settings, facebook_url: e.target.value })}
                    placeholder="https://facebook.com/..."
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Info (Logo) */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Branding</CardTitle>
                <CardDescription>Logo display.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-center pt-2">
                <div className="relative w-32 h-32 rounded-full border-2 border-dashed border-slate-200 flex items-center justify-center overflow-hidden bg-slate-50 mb-4 group cursor-pointer hover:border-blue-400 transition-colors">
                  {settings.logo_url ? (
                    <img src={settings.logo_url} alt="Logo" className="w-full h-full object-contain p-2" />
                  ) : (
                    <div className="text-center p-4">
                      <FaImage className="mx-auto text-2xl text-slate-300 mb-1" />
                      <p className="text-[10px] text-slate-400 font-medium">Logo</p>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white text-[10px] space-y-1">
                    <FaImage className="text-lg" />
                    <span>Upload</span>
                  </div>
                  <input 
                    type="file" 
                    className="absolute inset-0 opacity-0 cursor-pointer" 
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e, "logo_url")}
                  />
                </div>
                <p className="text-xs text-center text-slate-500 max-w-[150px]">
                  Square or round PNG/SVG works best.
                </p>
              </CardContent>
            </Card>

            <div className="sticky top-8">
              <Button 
                type="submit" 
                className="w-full py-6 rounded-xl shadow-lg shadow-slate-200 hover:shadow-slate-300 transition-all font-bold text-base"
                disabled={saving}
              >
                {saving ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                    Saving...
                  </>
                ) : (
                  <>
                    <FaSave className="mr-2" /> Save Settings
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </form>

      <CropModal
        isOpen={isCropModalOpen}
        onClose={() => setIsCropModalOpen(false)}
        imageSrc={tempImage}
        onCropComplete={handleCropComplete}
        aspect={16 / 5} /* Wider banner aspect ratio */
      />
    </div>
  );
}
