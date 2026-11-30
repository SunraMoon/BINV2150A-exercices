// Model : types du formulaire d'ajout de recette.
// Les champs sont des chaînes (valeurs saisies) : ils sont convertis en nombres
// seulement à la soumission (voir RecipeForm).
export interface RecipeFormData {
  title: string;
  description: string;
  imageUrl: string;
  prepTime: string;
  cookTime: string;
  servings: string;
  difficulty: number;
  categoryId: string;
}

export interface IngredientInput {
  key: number;
  name: string;
  quantity: string;
  unit: string;
}

export interface StepInput {
  key: number;
  instruction: string;
}

// Brouillon complet du formulaire (Exo 17.5)
export interface RecipeDraft {
  form: RecipeFormData;
  ingredients: IngredientInput[];
  steps: StepInput[];
}