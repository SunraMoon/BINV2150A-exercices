import { BrowserRouter, Routes, Route } from "react-router";
import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import AddRecipePage from "./pages/AddRecipePage";
import RecipeDetailPage from "./pages/RecipeDetailPage";
import NotFoundPage from "./pages/NotFoundPage";
import { useRecipes } from "./hooks/useRecipes";
import { useFavorites } from "./hooks/useFavorites";
import { useCategories } from "./hooks/useCategories";

const theme = createTheme({ palette: { primary: { main: "#e65100" } } });

const App = () => {
  // Les hooks partagés sont appelés UNE SEULE FOIS, ici, dans le parent
  // commun qui ne disparaît jamais ; leurs valeurs sont passées aux pages en props.
  const { recipes, loading, error, addRecipe, deleteRecipe } = useRecipes();
  const { favoriteIds, toggleFavorite, isFavorite } = useFavorites();
  const { categories } = useCategories();

  // Une recette supprimée ne doit pas rester dans les favoris
  const handleDeleteRecipe = (id: number) => {
    deleteRecipe(id);
    if (isFavorite(id)) toggleFavorite(id);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout favoritesCount={favoriteIds.length} />}>
            <Route
              index
              element={
                <HomePage
                  recipes={recipes}
                  categories={categories}
                  loading={loading}
                  error={error}
                  favorites={favoriteIds}
                  onToggleFavorite={toggleFavorite}
                />
              }
            />
            <Route
              path="recipes/new"
              element={<AddRecipePage categories={categories} onAdd={addRecipe} />}
            />
            <Route
              path="recipes/:id"
              element={<RecipeDetailPage onDelete={handleDeleteRecipe} />}
            />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;
