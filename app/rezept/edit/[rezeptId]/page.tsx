import React, { FormEvent, useState } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { notFound } from "next/navigation";

import RezeptEdit from "./RezeptEdit";

export default async function rezeptPage({
  params: { rezeptId },
}: {
  params: { rezeptId: string };
}) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: rezepte, error } = await supabase
    .from("rezepte")
    .select("*")
    .eq("id", rezeptId)
    .single();

  const { data: publicUrl } = await supabase.storage
    .from("rezeptImg")
    .createSignedUrl("images/meal.jpg", 60);

  if (!rezepte) {
    notFound();
  }

  if (user && rezepte.user_id != user.id) {
    return redirect("/dashboard");
  }

  return <RezeptEdit rezept={rezepte} />;
}
