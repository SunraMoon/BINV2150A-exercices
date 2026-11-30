// ViewModel : le brouillon du formulaire d'ajout, enregistré dans le sessionStorage.
// Utilisé uniquement par RecipeForm : pas besoin de le partager via App.
import { useState, useEffect } from "react";
import { loadDraft, saveDraft, clearDraft } from "../utils/storage";
import type { RecipeFormData, IngredientInput, StepInput } from "../models/recipeForm";

const initialForm: RecipeFormData = {
  title: "",
  description: "",
  imageUrl: "",
  prepTime: "",
  cookTime: "",
  servings: "",
  difficulty: 1,
  categoryId: "",
};

export const useRecipeDraft = () => {
  // Brouillon lu une seule fois, au premier rendu
  const [draft] = useState(() => loadDraft());

  // Brouillon s'il existe, sinon formulaire vide
  const [form, setForm] = useState<RecipeFormData>(() => draft?.form ?? initialForm);
  const [ingredients, setIngredients] = useState<IngredientInput[]>(
    () => draft?.ingredients ?? []
  );
  const [steps, setSteps] = useState<StepInput[]>(() => draft?.steps ?? []);

  // Chaque modification est enregistrée dans le brouillon
  useEffect(() => {
    saveDraft({ form, ingredients, steps });
  }, [form, ingredients, steps]);

  // Vide le formulaire et supprime le brouillon (Exo 17.6)
  const resetDraft = () => {
    clearDraft();
    setForm(initialForm);
    setIngredients([]);
    setSteps([]);
  };

  return { form, setForm, ingredients, setIngredients, steps, setSteps, resetDraft };
};