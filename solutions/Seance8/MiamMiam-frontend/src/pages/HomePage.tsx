import { useState, useEffect } from "react";
import { Box, Typography, Button } from "@mui/material";
import { useSearchParams } from "react-router";
import RecipeList from "../components/RecipeList";
import { SearchBar } from "../components/SearchBar";
import { CategoryFilter } from "../components/CategoryFilter";
import type { Recipe } from "../models/recipe";

type HomePageProps = {
  recipes: Recipe[];
  favorites: number[];
  onToggleFavorite: (id: number) => void;
};

const HomePage = ({ recipes, favorites, onToggleFavorite }: HomePageProps) => {
  // Exo 17.1 : titre de l'onglet
  useEffect(() => {
    document.title = "MiamMiam";
  }, []);

  const [searchParams, setSearchParams] = useSearchParams();

  // Exo 16.6 : filtres lus dans l'URL
  const query = searchParams.get("search") ?? ""; // ce qui est TAPÉ
  const categoryParam = searchParams.get("category");
  const categoryNumber = Number(categoryParam);
  const categoryId =
    categoryParam !== null && !Number.isNaN(categoryNumber) ? categoryNumber : null;

  // Exo 18.1 : ce qui est RECHERCHÉ, mis à jour 300 ms après la dernière frappe
  const [debouncedQuery, setDebouncedQuery] = useState(query);

  useEffect(() => {
    // Exo 18.3 : console.log("effet : timeout programmé pour", query);
    const timeoutId = setTimeout(() => setDebouncedQuery(query), 300);
    return () => {
      // Exo 18.3 : console.log("nettoyage : timeout annulé pour", query);
      clearTimeout(timeoutId);
    };
  }, [query]);

  // Exo 18.2 : valeur dérivée, pas de nouvel état
  const isSearching = query !== debouncedQuery;

  const updateFilters = (search: string, category: number | null) => {
    const params: Record<string, string> = {};
    if (search !== "") params.search = search;
    if (category !== null) params.category = String(category);
    setSearchParams(params);
  };

  const handleQueryChange = (value: string) => updateFilters(value, categoryId);
  const handleCategoryChange = (id: number | null) => updateFilters(query, id);
  const resetFilters = () => setSearchParams({});

  // Exo 18.1 : on filtre avec debouncedQuery (et plus avec query)
  const filteredRecipes = recipes.filter((recipe) => {
    const text = `${recipe.title} ${recipe.description}`.toLowerCase();
    const matchesQuery = text.includes(debouncedQuery.toLowerCase());
    const matchesCategory = categoryId === null || recipe.categoryId === categoryId;
    return matchesQuery && matchesCategory;
  });

  return (
    <>
      <SearchBar value={query} onChange={handleQueryChange} />
      <CategoryFilter selectedId={categoryId} onSelect={handleCategoryChange} />

      {/* Exo 18.2 : indicateur pendant l'attente */}
      {isSearching && (
        <Typography color="text.secondary" sx={{ mb: 1 }}>Recherche…</Typography>
      )}

      <Typography sx={{ mb: 2, fontWeight: "bold" }}>
        {filteredRecipes.length} recette(s) trouvée(s)
      </Typography>

      {filteredRecipes.length === 0 ? (
        <Box sx={{ textAlign: "center", my: 4 }}>
          <Typography color="text.secondary" gutterBottom>
            Aucune recette ne correspond à vos critères.
          </Typography>
          <Button variant="outlined" onClick={resetFilters}>Réinitialiser les filtres</Button>
        </Box>
      ) : (
        <RecipeList
          recipes={filteredRecipes}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </>
  );
};

export default HomePage;