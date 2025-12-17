import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import { SupabaseClient } from "@supabase/supabase-js";
import RezeptHeader from "@/components/rezeptCardAnsicht";

interface Rezept {
  id: number;
  titel: string;
  beschreibung: string;
  image_url: string | null;
}

const fetchRezepte = async (
  supabase: SupabaseClient,
  userId: string
): Promise<Rezept[]> => {
  const { data: rezepte, error } = await supabase
    .from("rezepte")
    .select("id, titel, beschreibung,image_url")
    .eq("user_id", userId);

  if (error) {
    console.error("Fehler beim Laden der Rezepte:", error);
    return [];
  }

  return rezepte as Rezept[];
};

const RezepteOverview = async () => {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return redirect("/login");
  }

  if (!user.id) {
    return <p>Authentication error: user id is unavailable</p>;
  }

  const rezepte = await fetchRezepte(supabase, user.id);

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold leading-tight text-gray-900 text-center">
          Meine Rezepte
        </h1>
      </div>
      <div className="max-w-7xl mx-auto py-0 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {rezepte.map((rezept) => (
              <RezeptHeader
                key={rezept.id}
                id={rezept.id}
                titel={rezept.titel}
                beschreibung={rezept.beschreibung}
                imgUrl={rezept.image_url ?? "https://hfvdkcyyawywsshrwtjx.supabase.co/storage/v1/object/public/rezeptImg/images/default_image.jpg"}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RezepteOverview;
