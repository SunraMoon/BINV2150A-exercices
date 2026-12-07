// ViewModel : les catégories, chargées depuis l'API.
// Appelé UNE SEULE FOIS, dans App (sinon une requête par composant qui l'appelle).
import { useState, useEffect } from "react";
import { getCategories } from "../services/categories.service";
import type { Category } from "../models/category";

export const useCategories = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getCategories()
      .then((data) => setCategories(data))
      .catch((err: unknown) =>
        setError(err instanceof Error ? err.message : "Erreur inconnue")
      )
      .finally(() => setLoading(false));
  }, []);

  return { categories, loading, error };
};
