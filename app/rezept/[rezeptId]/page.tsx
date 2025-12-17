import { createClient } from "@/utils/supabase/server";
import Image from "next/image";
import { notFound } from "next/navigation";

import DeleteButton from "./Delete_button";
import BearbeitenButton from "./Bearbeiten_button";
import MacronutrientsDisplay from "@/components/MacronutrientsDisplay";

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

  if (!rezepte) {
    notFound();
  }

  let isOwner = false;
  if (user && rezepte.user_id === user.id) {
    isOwner = true;
    console.log("User ID:", user.id);
  }

  return (
    <div className="mx-auto py-8 max-w-6xl">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden min-h-screen">
        <div className="relative w-full h-96">
          <Image
            src={rezepte.image_url ?? "https://hfvdkcyyawywsshrwtjx.supabase.co/storage/v1/object/public/rezeptImg/images/default_image.jpg"}
            alt={rezepte.titel}
            fill
            style={{ objectFit: "cover" }}
            className="absolute inset-0"
            priority={true}
          />

          <div className="absolute top-2 right-2 rounded flex space-x-2">
            {isOwner && <BearbeitenButton rezeptId={rezepte.id} />}
            {isOwner && <DeleteButton rezeptId={rezepte.id} rezeptUrl={rezepte.image_url} />}
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-6 bg-black max-w-md rounded-lg shadow-lg mx-10 my-10 bg-opacity-80">
            <h1 className="text-4xl font-bold text-white mb-2">
              {rezepte.titel}
            </h1>
            <p className="text-xl text-white">{rezepte.beschreibung}</p>
            <p className="text-lg mt-4 text-white opacity-100">
              Dauer: {rezepte.dauer} min
            </p>
          </div>
        </div>

        <div className="p-6 flex flex-row mx-8 my-10">
          <div className="mb-8 flex-1">
            <h2 className="text-2xl font-bold mb-4 text-center">Zutaten:</h2>
            <ul className="list-inside list-none">
              {rezepte.zutaten.map((zutat: string, index: number) => (
                <li key={index} className="text-lg">
                  {zutat}
                </li>
              ))}
            </ul>
          </div>
          <div className=" flex-1">
            <h3 className="text-2xl font-bold mb-4 text-center">Anleitung:</h3>
            <p className="text-lg whitespace-pre-line">{rezepte.anleitung}</p>
          </div>
        </div>

        <div className="p-6 mx-8 my-10 bg-gray-100 rounded-lg shadow-md">
          <MacronutrientsDisplay
            all={rezepte.kalorien}
            carbs={rezepte.carbs}
            fats={rezepte.fats}
            protein={rezepte.proteins}
          />
        </div>
      </div>
    </div>
  );
}
