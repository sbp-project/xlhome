"use client";

import { useRouter } from "next/navigation";
import { createSupabaseBrowser } from "@/lib/supabase/client";
import { supabaseConfigured } from "@/lib/env";

export default function SignOutButton() {
  const router = useRouter();

  async function handleSignOut() {
    if (supabaseConfigured) {
      await createSupabaseBrowser().auth.signOut();
    }
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={handleSignOut}
      className="rounded-full border border-slate-200 px-3 py-1 font-medium text-slate-600 transition hover:border-red-200 hover:text-red-600"
    >
      Keluar
    </button>
  );
}
