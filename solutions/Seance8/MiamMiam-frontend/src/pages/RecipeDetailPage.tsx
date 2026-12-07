import { useState, useEffect } from "react";
import { Typography, Button, Box, CircularProgress } from "@mui/material";
import { Link, useParams, useNavigate } from "react-router";
import RecipeDetail from "../components/RecipeDetail";
import CookingTimer from "../components/CookingTimer";
import { getRecipe } from "../services/recipes.service";
import type { Recipe } from "../models/recipe";

type RecipeDetailPageProps = {
  onDelete: (id: number) => void;
};

// Résultat d'un chargement : pour quel id, et la recette (null = introuvable)
type LoadResult = { id: number; recipe: Recipe | null };

const RecipeDetailPage = ({ onDelete }: RecipeDetailPageProps) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const recipeId = Number(id); // "abc" → NaN
  const isInvalidId = Number.isNaN(recipeId);

  const [result, setResult] = useState<LoadResult | null>(null);

  // Exo 21.6 : chargement de la recette depuis l'API
  useEffect(() => {
    if (isInvalidId) return; // /recipes/abc : inutile d'interroger l'API

    let ignore = false; // ignore une réponse arrivée après un changement d'id
    getRecipe(recipeId)
      .then((data) => {
        if (!ignore) setResult({ id: recipeId, recipe: data });
      })
      .catch(() => {
        if (!ignore) setResult({ id: recipeId, recipe: null }); // 404 → introuvable
      });
    return () => {
      ignore = true;
    };
  }, [recipeId, isInvalidId]);

  // Valeurs dérivées : en chargement tant que le résultat ne correspond pas à l'id de l'URL
  // (évite un setLoading(true) dans l'effet, refusé par la règle set-state-in-effect)
  const loading = !isInvalidId && (result === null || result.id !== recipeId);
  const recipe = !isInvalidId && !loading ? result?.recipe ?? null : null;

  // Exo 17.1 : titre de l'onglet (avant les return : règle des hooks)
  const pageTitle = recipe ? `${recipe.title} - MiamMiam` : "MiamMiam";
  useEffect(() => {
    document.title = pageTitle;
  }, [pageTitle]);

  if (loading) {
    return (
      <Box sx={{ textAlign: "center", my: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  // Exo 16.1 + 21.6 : id non numérique, inconnu (404) ou API injoignable
  if (!recipe) {
    return (
      <>
        <Typography variant="h5" gutterBottom>Recette introuvable.</Typography>
        <Button component={Link} to="/">Retour aux recettes</Button>
      </>
    );
  }

  // Exo 16.3 : replace → impossible de revenir sur la recette supprimée
  const handleDelete = () => {
    onDelete(recipe.id);
    navigate("/", { replace: true });
  };

  return (
    <>
      <Button onClick={() => navigate(-1)} sx={{ mb: 2 }}>← Retour</Button>

      {/* key : nouvelle recette → nouveau composant → portions remises à zéro */}
      <RecipeDetail key={recipe.id} recipe={recipe} />

      {/* Exo 18.4 */}
      {recipe.cookTime > 0 && <CookingTimer key={recipe.id} minutes={recipe.cookTime} />}

      <Box sx={{ mt: 3 }}>
        <Button variant="contained" color="error" onClick={handleDelete}>
          Supprimer
        </Button>
      </Box>
    </>
  );
};

export default RecipeDetailPage;
