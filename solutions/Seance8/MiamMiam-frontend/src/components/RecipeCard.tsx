import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Chip,
  Rating,
  Box,
} from "@mui/material";
import { Link } from "react-router";
import type { Recipe } from "../models/recipe";
import type { Category } from "../models/category";
import FavoriteButton from "./FavoriteButton";

interface RecipeCardProps {
  recipe: Recipe;
  category: Category | undefined; // undefined si catégories pas encore chargées
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
}

const RecipeCard = ({ recipe, category, isFavorite, onToggleFavorite }: RecipeCardProps) => {
  const totalTime = recipe.prepTime + recipe.cookTime;

  return (
    <Card sx={{ maxWidth: 345, display: "flex", flexDirection: "column", height: "100%" }}>
      {recipe.imageUrl && (
        <CardMedia component="img" height="200" image={recipe.imageUrl} alt={recipe.title} />
      )}

      <CardContent sx={{ flexGrow: 1 }}>
        {/* Catégorie et tags */}
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5, mb: 1 }}>
          {category && <Chip label={category.name} color="primary" size="small" />}
          {recipe.tags.map((tag) => (
            <Chip key={tag} label={tag} variant="outlined" size="small" />
          ))}
        </Box>

        <Typography variant="h6" component="h2" gutterBottom>
          {recipe.title}
        </Typography>

        {recipe.description && (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
            {recipe.description}
          </Typography>
        )}

        <Typography variant="body2" color="text.secondary">
          Durée : {totalTime} min (prépa : {recipe.prepTime} min, cuisson : {recipe.cookTime} min)
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 1 }}>
          <Rating value={recipe.difficulty} max={5} readOnly size="small" />
          <Typography variant="caption" color="text.secondary">
            ({recipe.difficulty}/5)
          </Typography>
        </Box>
      </CardContent>

      <CardActions sx={{ justifyContent: "space-between" }}>
        {/* Exo 15.5 : navigation sans rechargement */}
        <Button size="small" component={Link} to={`/recipes/${recipe.id}`}>
          Voir la recette
        </Button>
        {/* Exo 16.3 : le bouton « Supprimer » est sur la page de détail */}
        <FavoriteButton isFavorite={isFavorite} onToggle={() => onToggleFavorite(recipe.id)} />
      </CardActions>
    </Card>
  );
};

export default RecipeCard;
