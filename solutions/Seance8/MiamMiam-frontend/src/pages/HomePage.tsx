import { useEffect } from "react";
import { Box, Typography, Button, CircularProgress, Alert } from "@mui/material";
import { useSearchParams } from "react-router";
import RecipeList from "../components/RecipeList";
import { SearchBar } from "../components/SearchBar";
import { CategoryFilter } from "../components/CategoryFilter";
import { useDebouncedValue } from "../hooks/useDebouncedValue";
import type { Recipe } from "../models/recipe";
import type { Category } from "../models/category";

type HomePageProps = {
  recipes: Recipe[];
  categories: Category[];
  loading: boolean;
  error: string | null;
  favorites: number[];
  onToggleFavorite: (id: number) => void;
};

const HomePage = ({
  recipes,
  categories,
  loading,
  error,
  favorites,
  onToggleFavorite,
}: HomePageProps) => {
  // Exo 17.1 : titre de l'onglet
  useEffect(() => {
    document.title = "MiamMiam";
  }, []);

  const [searchParams, setSearchParams] = useSearchParams();

  // Exo 16.6 : les filtres sont dans l'URL (partageables, conservés après F5)
  const query = searchParams.get("search") ?? ""; // ce qui est TAPÉ
  const categoryParam = searchParams.get("category");
  const categoryNumber = Number(categoryParam);
  const categoryId =
    categoryParam !== null && !Number.isNaN(categoryNumber) ? categoryNumber : null;

  // Exo 18.1 + 19.7 : ce qui est RECHERCHÉ, 300 ms après la dernière frappe
  const debouncedQuery = useDebouncedValue(query, 300);

  // Exo 18.2 : valeur dérivée, pas de nouvel état
  const isSearching = query !== debouncedQuery;

  // setSearchParams remplace TOUS les paramètres : on reconstruit toujours les deux filtres
  const updateFilters = (search: string, category: number | null) => {
    const params: Record<string, string> = {};
    if (search !== "") params.search = search;
    if (category !== null) params.category = String(category);
    setSearchParams(params);
  };

  const handleQueryChange = (value: string) => updateFilters(value, categoryId);
  const handleCategoryChange = (id: number | null) => updateFilters(query, id);
  const resetFilters = () => setSearchParams({});

  // Valeur dérivée, calculée pendant le rendu (pas d'effet)
  const filteredRecipes = recipes.filter((recipe) => {
    const text = `${recipe.title} ${recipe.description}`.toLowerCase();
    const matchesQuery = text.includes(debouncedQuery.toLowerCase());
    const matchesCategory = categoryId === null || recipe.categoryId === categoryId;
    return matchesQuery && matchesCategory;
  });

  // Exo 21.5 : les trois états (après TOUS les hooks : règle des hooks)
  if (loading) {
    return (
      <Box sx={{ textAlign: "center", my: 4 }}>
        <CircularProgress />
      </Box>
    );
  }
  if (error) {
    return <Alert severity="error">Impossible de charger les recettes : {error}</Alert>;
  }

  return (
    <>
      <SearchBar value={query} onChange={handleQueryChange} />
      <CategoryFilter
        categories={categories}
        selectedId={categoryId}
        onSelect={handleCategoryChange}
      />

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
          categories={categories}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </>
  );
};

export default HomePage;
