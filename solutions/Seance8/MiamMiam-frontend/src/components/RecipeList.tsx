import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import RecipeCard from "./RecipeCard";
import type { Recipe } from "../models/recipe";
import type { Category } from "../models/category";

interface RecipeListProps {
  recipes: Recipe[];
  categories: Category[];
  favorites: number[];
  onToggleFavorite: (id: number) => void;
}

const RecipeList = ({ recipes, categories, favorites, onToggleFavorite }: RecipeListProps) => {
  if (recipes.length === 0) {
    return <Typography>Aucune recette pour le moment.</Typography>;
  }

  return (
    <Grid container spacing={2}>
      {/* key = recipe.id : stable et unique (jamais l'index, Trouvez l'erreur 2) */}
      {recipes.map((recipe) => (
        <Grid key={recipe.id} size={{ xs: 12, sm: 6, md: 4 }}>
          <RecipeCard
            recipe={recipe}
            category={categories.find((c) => c.id === recipe.categoryId)}
            isFavorite={favorites.includes(recipe.id)}
            onToggleFavorite={onToggleFavorite}
          />
        </Grid>
      ))}
    </Grid>
  );
};

export default RecipeList;
