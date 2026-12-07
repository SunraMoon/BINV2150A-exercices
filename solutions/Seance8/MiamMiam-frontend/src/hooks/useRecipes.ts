// ViewModel : la liste des recettes, chargée depuis l'API.
// Appelé UNE SEULE FOIS, dans App.
import { useState, useEffect } from "react";
import { getRecipes, createRecipe } from "../services/recipes.service";
import type { Recipe, NewRecipe } from "../models/recipe";

export const useRecipes = () => {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Exo 21.3 : chargement au démarrage = synchronisation avec le serveur → effet
  // (la callback de useEffect ne peut pas être async : on utilise .then)
  useEffect(() => {
    getRecipes()
      .then((data) => setRecipes(data))
      .catch((err: unknown) =>
        setError(err instanceof Error ? err.message : "Erreur inconnue")
      )
      .finally(() => setLoading(false));
  }, []);

  // Exo 21.7 : la recette est créée par l'API, qui choisit l'id
  const addRecipe = async (newRecipe: NewRecipe): Promise<number> => {
    const created = await createRecipe({ ...newRecipe, authorId: 1 });
    setRecipes((prev) => [...prev, created]);
    return created.id;
  };

  // Suppression encore uniquement locale (DELETE vers l'API : plus tard)
  const deleteRecipe = (id: number) => {
    setRecipes((prev) => prev.filter((recipe) => recipe.id !== id));
  };

  return { recipes, loading, error, addRecipe, deleteRecipe };
};
