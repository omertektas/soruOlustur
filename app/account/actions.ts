"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { internalRoutes, routes } from "@/lib/site";
import { createServerSupabase } from "@/lib/supabase/server";

/** Permanently deletes the signed-in user's account (see public.delete_own_account in schema.sql). */
export async function deleteAccount(formData: FormData) {
  await requireUser(routes.account);
  if (formData.get("confirm") !== "on") redirect(`${routes.account}?hata=onay`);

  const supabase = await createServerSupabase();
  const { error } = await supabase.rpc("delete_own_account");
  if (error) redirect(`${routes.account}?hata=silme`);

  // The auth user no longer exists; clear the session cookies in this browser too.
  await supabase.auth.signOut();
  revalidatePath(internalRoutes.home, "layout");
  redirect(routes.home);
}
