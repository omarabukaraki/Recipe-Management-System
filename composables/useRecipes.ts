export interface Recipe {
  id: number;
  name: string;
  ingredients: string[];
  instructions: string[];
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
  difficulty: "Easy" | "Medium" | "Hard";
  cuisine: string;
  caloriesPerServing: number;
  tags: string[];
  userId: number;
  image: string;
  rating: number;
  reviewCount: number;
  mealType: string[];
}

const mapDummyJsonToRecipe = (recipe: any): Recipe => ({
  id: recipe.id,
  name: recipe.name,
  ingredients: recipe.ingredients || [],
  instructions: recipe.instructions || [],
  prepTimeMinutes: recipe.prepTimeMinutes || 0,
  cookTimeMinutes: recipe.cookTimeMinutes || 0,
  servings: recipe.servings || 1,
  difficulty: recipe.difficulty || "Easy",
  cuisine: recipe.cuisine || "",
  caloriesPerServing: recipe.caloriesPerServing || 0,
  tags: recipe.tags || [],
  userId: recipe.userId || 1,
  image: recipe.image || "",
  rating: recipe.rating || 0,
  reviewCount: recipe.reviewCount || 0,
  mealType: recipe.mealType || [],
});

const API_URL = "https://dummyjson.com/recipes";

export const useRecipes = () => {
  const fetchRecipes = () => {
    return useAsyncData<Recipe[], Error>("recipes", async () => {
      const response = await $fetch<any>(API_URL);
      const recipesArray = Array.isArray(response)
        ? response
        : response.recipes || [];
      return recipesArray.map(mapDummyJsonToRecipe);
    });
  };

  const fetchRecipeById = (id: number) => {
    return useAsyncData<Recipe, Error>(`recipe-${id}`, async () => {
      const response = await $fetch<any>(`${API_URL}/${id}`);
      return mapDummyJsonToRecipe(response);
    });
  };

  const createRecipe = async (
    recipe: Omit<Recipe, "id" | "rating" | "reviewCount">
  ) => {
    try {
      const response = await $fetch<any>(`${API_URL}/add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: recipe,
      });

      return { recipe: mapDummyJsonToRecipe(response), error: null };
    } catch (err) {
      return { recipe: null, error: err as Error };
    }
  };

  const updateRecipe = async (
    id: number,
    updates: Partial<Omit<Recipe, "id">>
  ) => {
    try {
      const response = await $fetch<any>(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: updates,
      });

      return { recipe: mapDummyJsonToRecipe(response), error: null };
    } catch (err) {
      return { recipe: null, error: err as Error };
    }
  };

  const deleteRecipe = async (id: number) => {
    try {
      const response = await $fetch<any>(`${API_URL}/${id}`, {
        method: "DELETE",
      });
      return { result: response, error: null };
    } catch (err) {
      return { result: null, error: err as Error };
    }
  };

  return {
    fetchRecipes,
    fetchRecipeById,
    createRecipe,
    updateRecipe,
    deleteRecipe,
  };
};
