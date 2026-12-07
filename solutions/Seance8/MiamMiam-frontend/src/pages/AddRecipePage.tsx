import { useEffect } from "react";
import { Typography, Button } from "@mui/material";
import { useNavigate } from "react-router";
import { RecipeForm } from "../components/RecipeForm";
import type { NewRecipe } from "../models/recipe";
import type { Category } from "../models/category";

type AddRecipePageProps = {
  categories: Category[];
  onAdd: (recipe: NewRecipe) => Promise<number>; // Exo 21.7 : requête POST, retourne l'id
};

const AddRecipePage = ({ categories, onAdd }: AddRecipePageProps) => {
  const navigate = useNavigate();

  // Exo 17.1 : titre de l'onglet
  useEffect(() => {
    document.title = "MiamMiam";
  }, []);

  // Exo 16.4 + 21.7 : on attend la réponse de l'API (l'id), puis on va sur la recette
  const handleAdd = async (newRecipe: NewRecipe) => {
    const id = await onAdd(newRecipe);
    navigate(`/recipes/${id}`);
  };

  return (
    <>
      <Typography variant="h4" component="h1" gutterBottom>Ajouter une recette</Typography>
      <RecipeForm categories={categories} onAdd={handleAdd} />
      {/* Exo 16.5 : Annuler → page précédente */}
      <Button onClick={() => navigate(-1)} sx={{ mt: 2 }}>Annuler</Button>
    </>
  );
};

export default AddRecipePage;
