import { createSupabaseBrowser } from "./supabase/client";

/**
 * Mengunggah file gambar ke bucket publik "media" pada Supabase Storage
 * dan mengembalikan URL publiknya.
 */
export async function uploadToMedia(file: File, folder: string) {
  const supabase = createSupabaseBrowser();
  const ext = file.name.split(".").pop() || "jpg";
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  const { error } = await supabase.storage
    .from("media")
    .upload(path, file, { cacheControl: "3600", upsert: false });
  if (error) throw error;

  const { data } = supabase.storage.from("media").getPublicUrl(path);
  return data.publicUrl;
}
