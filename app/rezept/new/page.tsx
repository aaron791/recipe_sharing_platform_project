import React, { FormEvent, useState } from "react";
import { redirect } from "next/navigation";
import RezeptCreation from "../new/RezeptCreation";
import { createClient } from "@/utils/supabase/server";

export default async function NewRecipe() {
  const supabase = createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return redirect("/login");
  }

  return <RezeptCreation />;
}
