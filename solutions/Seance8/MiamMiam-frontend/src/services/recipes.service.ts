// Model (MVVM) : tous les appels HTTP vers l'API des recettes
import type { Recipe } from "../models/recipe";

const API_URL = "http://localhost:3001";

export const getRecipes = async (): Promise<Recipe[]> => {
  const response = await fetch(`${API_URL}/recipes`);
  // fetch ne rejette pas pour un 404/500 : il faut vérifier response.ok
  if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
  const data = await response.json();
  return data as Recipe[]; // affirmation : contrat commun frontend/backend
};

export const getRecipe = async (id: number): Promise<Recipe> => {
  const response = await fetch(`${API_URL}/recipes/${id}`);
  if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
  const data = await response.json();
  return data as Recipe;
};

// Exo 21.7 : POST → le serveur crée la recette et renvoie la recette avec son id
export const createRecipe = async (recipe: Omit<Recipe, "id">): Promise<Recipe> => {
  const response = await fetch(`${API_URL}/recipes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(recipe),
  });
  if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
  const data = await response.json();
  return data as Recipe;
};
