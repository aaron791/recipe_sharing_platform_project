"use client";

import React, { FormEvent, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { fetchNutritionAnalysis } from "../../../../utils/edamam/edamam";
import MacronutrientsDisplay from "../../../../components/MacronutrientsDisplay";
import { createClient } from "../../../../utils/supabase/client";

interface RezeptEditProps {
  rezept: {
    id: string;
    titel: string;
    dauer: number;
    beschreibung: string;
    anleitung: string;
    public: boolean;
    zutaten: string[];
    kalorien: number;
    carbs: number;
    fats: number;
    proteins: number;
  };
}

export default function RezeptEdit({ rezept }: RezeptEditProps) {
  const router = useRouter();
  const supabase = createClient();

  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [titel, setTitel] = useState(rezept.titel);
  const [dauer, setDauer] = useState<number>(rezept.dauer);
  const [beschreibung, setBeschreibung] = useState(rezept.beschreibung);
  const [anleitung, setAnleitung] = useState(rezept.anleitung);
  const [isPublic, setIsPublic] = useState(rezept.public);
  const [zutaten, setZutaten] = useState(
    rezept.zutaten.map((zutat) => {
      const [name, amount, unit] = zutat.split(" ");
      return { name, amount, unit };
    })
  );

  const [all, setAll] = useState<number>(rezept.kalorien);
  const [carbs, setCarbs] = useState<number>(rezept.carbs);
  const [fats, setFats] = useState<number>(rezept.fats);
  const [protein, setProtein] = useState<number>(rezept.proteins);

  const handleZutatChange = (
    index: number,
    field: string,
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const newZutaten = zutaten.map((zutat, i) => {
      if (i === index) {
        return { ...zutat, [field]: event.target.value };
      }
      return zutat;
    });
    setZutaten(newZutaten);
  };

  const handleAddZutat = () => {
    setZutaten([...zutaten, { amount: "", unit: "", name: "" }]);
  };

  const handleRemoveZutat = (index: number) => {
    setZutaten(zutaten.filter((_, i) => i !== index));
  };

  const handleCalculateCalories = async () => {
    setError("");
    try {
      const data = await fetchNutritionAnalysis(zutaten);

      if (data) {
        setAll(data.ALL);
        setCarbs(data.CARBS);
        setFats(data.FATS);
        setProtein(data.PROTEIN);
      } else {
        setAll(0);
        setCarbs(0);
        setFats(0);
        setProtein(0);
        setError(
          "Fehler bei der Berechnung der Nährwerte! Bitte überprüfen Sie die Rechtschreibung aller Zutaten!"
        );
      }
    } catch (error) {
      console.error("Error calculating nutritional data:", error);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);

    const zutatenValues = zutaten
      .filter((zutat) => zutat.name && zutat.amount && zutat.unit)
      .map((zutat) => `${zutat.name} ${zutat.amount} ${zutat.unit}`);

    if (zutatenValues.length === 0) {
      setError("Es muss mindestens eine vollständige Zutat vorhanden sein.");
      setIsSubmitting(false);
      return;
    }

    // fetch final macronutrions for the recipie
    setError("");
    let tmpAll = 0;
    let tmpCarbs = 0;
    let tmpFats = 0;
    let tmpProteins = 0;

    try {
      const data = await fetchNutritionAnalysis(zutaten);
      if (data) {
        tmpAll = data.ALL;
        tmpCarbs = data.CARBS;
        tmpFats = data.FATS;
        tmpProteins = data.PROTEIN;
      } else {
        setError(
          "Fehler bei der Berechnung der Nährwerte! Bitte überprüfen Sie die Rechtschreibung aller Zutaten!"
        );
        setIsSubmitting(false);
        return;
      }
    } catch (error) {
      console.error("Error calculating nutritional data:", error);
      setIsSubmitting(false);
      return;
    }

    // update the existing recipe in supabase
    const { error: updateError } = await supabase
      .from("rezepte")
      .update({
        titel,
        dauer,
        zutaten: zutatenValues,
        anleitung,
        beschreibung,
        public: isPublic,
        kalorien: tmpAll,
        carbs: tmpCarbs,
        fats: tmpFats,
        proteins: tmpProteins,
      })
      .eq("id", rezept.id);

    if (updateError) {
      console.error("Fehler beim Aktualisieren des Rezepts:", updateError);
      setIsSubmitting(false);
      return;
    }

    console.log("Rezept erfolgreich aktualisiert");
    router.push("/dashboard");
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
        <h2 className="text-2xl font-bold mb-4">Rezept bearbeiten</h2>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="mb-4">
            <label
              htmlFor="titel"
              className="block text-sm font-medium text-gray-700"
            >
              Rezept Titel
            </label>
            <input
              id="titel"
              name="titel"
              type="text"
              value={titel}
              onChange={(e) => setTitel(e.target.value)}
              placeholder="Rezept Titel eingeben"
              className="block w-full p-2 border border-gray-300 rounded-md"
              required
            />
          </div>
          <div className="mb-4">
            <label
              htmlFor="dauer"
              className="block text-sm font-medium text-gray-700"
            >
              Dauer (in Minuten)
            </label>
            <input
              id="dauer"
              name="dauer"
              type="number"
              value={dauer}
              onChange={(e) => setDauer(parseFloat(e.target.value))}
              placeholder="Dauer in Minuten"
              className="block w-full p-2 border border-gray-300 rounded-md"
              required
            />
          </div>
          <div className="mb-4">
            <label
              htmlFor="beschreibung"
              className="block text-sm font-medium text-gray-700"
            >
              Beschreibung
            </label>
            <textarea
              id="beschreibung"
              name="beschreibung"
              value={beschreibung}
              onChange={(e) => setBeschreibung(e.target.value)}
              placeholder="Kurzbeschreibung des Rezepts"
              className="block w-full p-2 border border-gray-300 rounded-md h-24"
              required
            ></textarea>
          </div>
          <div className="mb-4">
            <label
              htmlFor="zutaten"
              className="block text-sm font-medium text-gray-700"
            >
              Zutaten (Name, Menge, Einheit)
            </label>
            {zutaten.map((zutat, index) => (
              <div key={index} className="flex items-center mb-2 space-x-2">
                <input
                  type="number"
                  value={zutat.amount}
                  onChange={(event) =>
                    handleZutatChange(index, "amount", event)
                  }
                  placeholder='z.B. "200"'
                  className="block w-full p-2 border border-gray-300 rounded-md"
                  required
                />
                <select
                  value={zutat.unit}
                  onChange={(event) => handleZutatChange(index, "unit", event)}
                  className="block w-full p-2 border border-gray-300 rounded-md"
                  required
                >
                  <option value="">Einheit wählen</option>
                  <option value="g">Gramm</option>
                  <option value="ml">Milliliter</option>
                  <option value="st">Stück</option>
                </select>
                <input
                  type="text"
                  value={zutat.name}
                  onChange={(event) => handleZutatChange(index, "name", event)}
                  placeholder='z.B. "Mehl"'
                  className="block w-full p-2 border border-gray-300 rounded-md"
                  required
                />
                <button
                  type="button"
                  onClick={() => handleRemoveZutat(index)}
                  className="ml-2 text-red-500"
                >
                  Entfernen
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={handleAddZutat}
              className="mt-2 text-blue-500"
            >
              + Zutat hinzufügen
            </button>
          </div>

          <div className="mb-4">
            <label
              htmlFor="anleitung"
              className="block text-sm font-medium text-gray-700"
            >
              Anleitung
            </label>
            <textarea
              id="anleitung"
              name="anleitung"
              value={anleitung}
              onChange={(e) => setAnleitung(e.target.value)}
              placeholder="Anleitung"
              className="block w-full p-2 border border-gray-300 rounded-md h-32"
              required
            ></textarea>
          </div>

          <div className="mb-4">
            <label
              htmlFor="sichtbarkeit"
              className="block text-sm font-medium text-gray-700"
            >
              Sichtbarkeit des Rezepts
            </label>
            <select
              id="sichtbarkeit"
              name="sichtbarkeit"
              value={isPublic ? "public" : "private"}
              onChange={(e) => setIsPublic(e.target.value === "public")}
              className="block w-full p-2 border border-gray-300 rounded-md"
              required
            >
              <option value="public">Öffentlich</option>
              <option value="private">Privat</option>
            </select>
          </div>

          <div className="mb-4">
            <label
              htmlFor="sichtbarkeit"
              className="block text-sm font-medium text-gray-700 mb-4"
            >
              Macronutrients
            </label>

            <MacronutrientsDisplay
              all={all}
              carbs={carbs}
              fats={fats}
              protein={protein}
            />
          </div>

          {error && <div className="text-red-500">{error}</div>}

          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? "Rezept wird aktualisiert..."
              : "Rezept aktualisieren"}
          </button>

          <button
            type="button"
            className="btn btn-primary ml-4"
            onClick={handleCalculateCalories}
            disabled={isSubmitting}
          >
            Berechne Kalorien
          </button>
        </form>
      </div>
    </div>
  );
}
