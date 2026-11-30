// ViewModel : la liste des recettes et les actions sur cette liste.
// Appelé UNE SEULE FOIS, dans App : chaque appel d'un hook a son propre état.
// En Partie 4, seul ce fichier changera (requêtes HTTP au lieu de data/recipes).
import { useState } from "react";
import { recipes as initialRecipes } from "../data/recipes";
import type { Recipe, NewRecipe } from "../models/recipe";

export const useRecipes = () => {
  const [recipes, setRecipes] = useState<Recipe[]>(initialRecipes);

  // Retourne l'id créé, pour naviguer vers la nouvelle recette (Exo 16.4)
  const addRecipe = (newRecipe: NewRecipe): number => {
    const recipe: Recipe = { ...newRecipe, id: Date.now(), authorId: 1 };
    setRecipes((prev) => [...prev, recipe]);
    return recipe.id;
  };

  const deleteRecipe = (id: number) => {
    setRecipes((prev) => prev.filter((recipe) => recipe.id !== id));
  };

  return { recipes, addRecipe, deleteRecipe };
};