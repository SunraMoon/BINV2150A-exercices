import { BrowserRouter, Routes, Route } from "react-router";
import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import AddRecipePage from "./pages/AddRecipePage";
import RecipeDetailPage from "./pages/RecipeDetailPage";
import NotFoundPage from "./pages/NotFoundPage";
import { useRecipes } from "./hooks/useRecipes";
import { useFavorites } from "./hooks/useFavorites";

const theme = createTheme({ palette: { primary: { main: "#e65100" } } });

const App = () => {
  // Exo 19 : les hooks partagés sont appelés UNE SEULE FOIS, ici, dans le parent
  // commun qui ne disparaît jamais ; leurs valeurs sont passées aux pages en props.
  const { recipes, addRecipe, deleteRecipe } = useRecipes();
  const { favoriteIds, toggleFavorite, isFavorite } = useFavorites();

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
                  favorites={favoriteIds}
                  onToggleFavorite={toggleFavorite}
                />
              }
            />
            <Route path="recipes/new" element={<AddRecipePage onAdd={addRecipe} />} />
            <Route
              path="recipes/:id"
              element={<RecipeDetailPage recipes={recipes} onDelete={handleDeleteRecipe} />}
            />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;