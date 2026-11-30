// ViewModel : les favoris, enregistrés dans le localStorage.
// La vue ne sait pas comment les favoris sont stockés.
import { useState, useEffect } from "react";
import { loadFavorites, saveFavorites } from "../utils/storage";

export const useFavorites = () => {
  // Initialisation paresseuse : le localStorage n'est lu qu'au premier rendu
  const [favoriteIds, setFavoriteIds] = useState<number[]>(() => loadFavorites());

  // Synchronisation avec le localStorage à chaque changement
  useEffect(() => {
    saveFavorites(favoriteIds);
  }, [favoriteIds]);

  const toggleFavorite = (recipeId: number) => {
    setFavoriteIds((prev) =>
      prev.includes(recipeId) ? prev.filter((id) => id !== recipeId) : [...prev, recipeId]
    );
  };

  const isFavorite = (recipeId: number) => favoriteIds.includes(recipeId);

  return { favoriteIds, toggleFavorite, isFavorite };
};