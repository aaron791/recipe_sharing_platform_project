import { createClient } from "@/utils/supabase/server";
import RezeptHeader from "@/components/rezeptCardAnsicht";

interface RezepteOverviewProps {
  rezepte: {
    id: number;
    titel: string;
    beschreibung: string;
    image_url: string;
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

const Index = async () => {
  const rezepte = await fetchRezepte();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-center">Rezept Übersicht</h1>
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
  );
};

export default Index;
