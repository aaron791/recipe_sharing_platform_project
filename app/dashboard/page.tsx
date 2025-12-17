import { createClient } from "@/utils/supabase/server";
import RezeptHeader from "@/components/rezeptCardAnsicht";

interface RezepteOverviewProps {
  rezepte: {
    id: number;
    titel: string;
    beschreibung: string;
    imgUrl: string;
  }[];
}

const fetchRezepte = async () => {
  const supabase = createClient();
  const { data: rezepte, error } = await supabase
    .from("rezepte")
    .select("id, titel, beschreibung,image_url");

  if (error) {
    console.error("Fehler beim Laden der Rezepte:", error);
    return [];
  }

  return rezepte;
};

const RezepteOverview = async () => {
  const rezepte = await fetchRezepte();

  return (
    <>
      <div className="min-h-screen bg-gray-100">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold leading-tight text-gray-900 text-center">
            Rezept Übersicht
          </h1>
        </div>
        <div className="max-w-7xl mx-auto py-0 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {rezepte.map((rezept) => (
                <RezeptHeader
                  id={rezept.id}
                  titel={rezept.titel}
                  beschreibung={rezept.beschreibung}
                  imgUrl={rezept.image_url}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default RezepteOverview;
