const EDAMAM_APP_ID = process.env.NEXT_PUBLIC_EDAMAM_APP_ID;
const EDAMAM_APP_KEY = process.env.NEXT_PUBLIC_EDAMAM_APP_KEY;

interface Ingredient {
  amount: string;
  unit: string;
  name: string;
}

interface NutritionData {
  ALL: number;
  CARBS: number;
  FATS: number;
  PROTEIN: number;
}

const createIngredientsString = async (ingredients: Ingredient[]) => {
  const ingredientStrings = ingredients.map((ingredient) => {
    let ingredientString = ingredient.amount;
    if (ingredient.unit) {
      ingredientString += `${ingredient.unit}`;
    }
    ingredientString += ` ${ingredient.name}`;
    return ingredientString;
  });

  return ingredientStrings;
};

export const fetchNutritionAnalysis = async (
  ingredients: Ingredient[]
): Promise<NutritionData | null> => {
  try {
    const ingrString = await createIngredientsString(ingredients);

    const url = `https://api.edamam.com/api/nutrition-details?app_id=${EDAMAM_APP_ID}&app_key=${EDAMAM_APP_KEY}`;
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ ingr: ingrString }),
    });

    if (!response.ok) {
      console.error("Ingredients not recognized by Edamam API");
      return null; 
    }

    const data = await response.json();

    // Extracting the required nutrients information
    const nutritionInfo: NutritionData = {
      ALL: data.totalNutrientsKCal.ENERC_KCAL.quantity,
      CARBS: data.totalNutrientsKCal.CHOCDF_KCAL.quantity,
      FATS: data.totalNutrientsKCal.FAT_KCAL.quantity,
      PROTEIN: data.totalNutrientsKCal.PROCNT_KCAL.quantity,
    };

    return nutritionInfo;
  } catch (error) {
    console.error("Error fetching nutrition data:", error);
    return null; 
  }
};
