import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import styled from 'styled-components';
import { Food, Recipe } from '../../types/electron';
import { api } from '../../services/api';
import { Card, CardHeader, CardTitle, CardDescription } from '../../components/Card/Card';
import { Button } from '../../components/Button/Button';
import { FormGroup, Label, Input, TextArea, FormRow, FormActions, ErrorMessage, Select } from '../../components/Form/FormElements';
import { PageContainer, PageHeader, PageTitle } from '../../components/PageContainer/PageContainer';

interface Ingredient {
  foodId: number;
  foodName: string;
  amount: number;
  unit: string;
}

export const RecipeForm: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEditMode = !!id;

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    instructions: '',
    prepTime: '',
    cookTime: '',
    servings: '',
  });

  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [availableFoods, setAvailableFoods] = useState<Food[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadFoods();
    if (isEditMode && id) {
      loadRecipe(parseInt(id));
    }
  }, [id]);

  const loadFoods = async () => {
    const result = await api.getAllFoods();
    if (result.success) {
      setAvailableFoods(result.data);
    }
  };

  const loadRecipe = async (recipeId: number) => {
    setLoading(true);
    const result = await api.getRecipe(recipeId);
    if (result.success) {
      const recipe = result.data;
      setFormData({
        name: recipe.name,
        description: recipe.description || '',
        instructions: recipe.instructions || '',
        prepTime: recipe.prepTime?.toString() || '',
        cookTime: recipe.cookTime?.toString() || '',
        servings: recipe.servings?.toString() || '',
      });
      setIngredients(recipe.ingredients.map(ing => ({
        foodId: ing.foodId,
        foodName: ing.foodName,
        amount: ing.amount,
        unit: ing.unit,
      })));
    } else {
      setError(result.error);
    }
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (ingredients.length === 0) {
      setError('Please add at least one ingredient');
      return;
    }

    setError(null);
    setLoading(true);

    const data = {
      name: formData.name,
      description: formData.description || undefined,
      instructions: formData.instructions || undefined,
      prepTime: formData.prepTime ? parseInt(formData.prepTime) : undefined,
      cookTime: formData.cookTime ? parseInt(formData.cookTime) : undefined,
      servings: formData.servings ? parseInt(formData.servings) : undefined,
      ingredients: ingredients.map(ing => ({
        foodId: ing.foodId,
        amount: ing.amount,
        unit: ing.unit,
      })),
    };

    let result;
    if (isEditMode && id) {
      result = await api.updateRecipe(parseInt(id), data);
    } else {
      result = await api.createRecipe(data);
    }

    if (result.success) {
      navigate('/recipes');
    } else {
      setError(result.error);
    }
    setLoading(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const addIngredient = () => {
    if (availableFoods.length === 0) {
      alert('Please add foods first before creating recipes');
      return;
    }
    const firstFood = availableFoods[0];
    setIngredients([
      ...ingredients,
      {
        foodId: firstFood.id,
        foodName: firstFood.name,
        amount: 1,
        unit: firstFood.unit,
      },
    ]);
  };

  const removeIngredient = (index: number) => {
    setIngredients(ingredients.filter((_, i) => i !== index));
  };

  const updateIngredient = (index: number, field: keyof Ingredient, value: any) => {
    const newIngredients = [...ingredients];
    if (field === 'foodId') {
      const food = availableFoods.find(f => f.id === parseInt(value));
      if (food) {
        newIngredients[index] = {
          ...newIngredients[index],
          foodId: food.id,
          foodName: food.name,
          unit: food.unit,
        };
      }
    } else {
      newIngredients[index] = {
        ...newIngredients[index],
        [field]: value,
      };
    }
    setIngredients(newIngredients);
  };

  return (
    <PageContainer>
      <PageHeader>
        <PageTitle>{isEditMode ? 'Edit Recipe' : 'Add New Recipe'}</PageTitle>
      </PageHeader>

      <Card>
        <CardHeader>
          <CardTitle>{isEditMode ? 'Update Recipe Details' : 'Enter Recipe Details'}</CardTitle>
          <CardDescription>
            {isEditMode 
              ? 'Update the information for this recipe.' 
              : 'Fill in the information for the new recipe.'}
          </CardDescription>
        </CardHeader>

        <form onSubmit={handleSubmit}>
          <FormGroup>
            <Label>Name *</Label>
            <Input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="e.g., Grilled Chicken Salad"
            />
          </FormGroup>

          <FormGroup>
            <Label>Description</Label>
            <TextArea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Brief description of the recipe"
            />
          </FormGroup>

          <FormGroup>
            <Label>Instructions</Label>
            <TextArea
              name="instructions"
              value={formData.instructions}
              onChange={handleChange}
              placeholder="Step-by-step cooking instructions"
            />
          </FormGroup>

          <FormRow>
            <FormGroup>
              <Label>Prep Time (minutes)</Label>
              <Input
                type="number"
                name="prepTime"
                value={formData.prepTime}
                onChange={handleChange}
                min="0"
                placeholder="e.g., 15"
              />
            </FormGroup>

            <FormGroup>
              <Label>Cook Time (minutes)</Label>
              <Input
                type="number"
                name="cookTime"
                value={formData.cookTime}
                onChange={handleChange}
                min="0"
                placeholder="e.g., 20"
              />
            </FormGroup>

            <FormGroup>
              <Label>Servings</Label>
              <Input
                type="number"
                name="servings"
                value={formData.servings}
                onChange={handleChange}
                min="1"
                placeholder="e.g., 4"
              />
            </FormGroup>
          </FormRow>

          <IngredientsSection>
            <SectionHeader>
              <SectionTitle>Ingredients *</SectionTitle>
              <Button type="button" onClick={addIngredient}>
                + Add Ingredient
              </Button>
            </SectionHeader>

            {ingredients.length === 0 ? (
              <EmptyMessage>No ingredients added yet. Click "Add Ingredient" to start.</EmptyMessage>
            ) : (
              <IngredientsList>
                {ingredients.map((ingredient, index) => (
                  <IngredientItem key={index}>
                    <IngredientFields>
                      <IngredientField>
                        <Label>Food</Label>
                        <Select
                          value={ingredient.foodId}
                          onChange={(e) => updateIngredient(index, 'foodId', e.target.value)}
                          required
                        >
                          {availableFoods.map(food => (
                            <option key={food.id} value={food.id}>
                              {food.name}
                            </option>
                          ))}
                        </Select>
                      </IngredientField>

                      <IngredientField>
                        <Label>Amount</Label>
                        <Input
                          type="number"
                          value={ingredient.amount}
                          onChange={(e) => updateIngredient(index, 'amount', parseFloat(e.target.value))}
                          min="0"
                          step="0.1"
                          required
                        />
                      </IngredientField>

                      <IngredientField>
                        <Label>Unit</Label>
                        <Input
                          type="text"
                          value={ingredient.unit}
                          onChange={(e) => updateIngredient(index, 'unit', e.target.value)}
                          required
                        />
                      </IngredientField>
                    </IngredientFields>

                    <RemoveButton type="button" onClick={() => removeIngredient(index)}>
                      🗑️ Remove
                    </RemoveButton>
                  </IngredientItem>
                ))}
              </IngredientsList>
            )}
          </IngredientsSection>

          {error && <ErrorMessage>{error}</ErrorMessage>}

          <FormActions>
            <Button type="submit" disabled={loading}>
              {loading ? 'Saving...' : isEditMode ? 'Update Recipe' : 'Create Recipe'}
            </Button>
            <Button type="button" variant="secondary" onClick={() => navigate('/recipes')}>
              Cancel
            </Button>
          </FormActions>
        </form>
      </Card>
    </PageContainer>
  );
};

const IngredientsSection = styled.div`
  margin-top: 32px;
  padding-top: 32px;
  border-top: 2px solid #e5e7eb;
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
`;

const SectionTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: #111827;
`;

const IngredientsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const IngredientItem = styled.div`
  background: #f9fafb;
  padding: 16px;
  border-radius: 8px;
  display: flex;
  gap: 16px;
  align-items: flex-end;
`;

const IngredientFields = styled.div`
  flex: 1;
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 12px;
`;

const IngredientField = styled.div``;

const RemoveButton = styled(Button)`
  background: #ef4444;
  white-space: nowrap;
  
  &:hover {
    background: #dc2626;
  }
`;

const EmptyMessage = styled.div`
  text-align: center;
  padding: 32px;
  color: #9ca3af;
  background: #f9fafb;
  border-radius: 8px;
`;

