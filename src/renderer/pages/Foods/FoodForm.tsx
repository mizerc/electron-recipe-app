import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Food } from '../../types/electron';
import { api } from '../../services/api';
import { Card, CardHeader, CardTitle, CardDescription } from '../../components/Card/Card';
import { Button } from '../../components/Button/Button';
import { FormGroup, Label, Input, TextArea, FormRow, FormActions, ErrorMessage } from '../../components/Form/FormElements';
import { PageContainer, PageHeader, PageTitle } from '../../components/PageContainer/PageContainer';

export const FoodForm: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEditMode = !!id;

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    unit: '',
    calories: '',
    protein: '',
    carbs: '',
    fat: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isEditMode && id) {
      loadFood(parseInt(id));
    }
  }, [id]);

  const loadFood = async (foodId: number) => {
    setLoading(true);
    const result = await api.getFood(foodId);
    if (result.success) {
      const food = result.data;
      setFormData({
        name: food.name,
        description: food.description || '',
        unit: food.unit,
        calories: food.calories?.toString() || '',
        protein: food.protein?.toString() || '',
        carbs: food.carbs?.toString() || '',
        fat: food.fat?.toString() || '',
      });
    } else {
      setError(result.error);
    }
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const data = {
      name: formData.name,
      description: formData.description || undefined,
      unit: formData.unit,
      calories: formData.calories ? parseFloat(formData.calories) : undefined,
      protein: formData.protein ? parseFloat(formData.protein) : undefined,
      carbs: formData.carbs ? parseFloat(formData.carbs) : undefined,
      fat: formData.fat ? parseFloat(formData.fat) : undefined,
    };

    let result;
    if (isEditMode && id) {
      result = await api.updateFood(parseInt(id), data);
    } else {
      result = await api.createFood(data);
    }

    if (result.success) {
      navigate('/foods');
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

  return (
    <PageContainer>
      <PageHeader>
        <PageTitle>{isEditMode ? 'Edit Food' : 'Add New Food'}</PageTitle>
      </PageHeader>

      <Card>
        <CardHeader>
          <CardTitle>{isEditMode ? 'Update Food Details' : 'Enter Food Details'}</CardTitle>
          <CardDescription>
            {isEditMode 
              ? 'Update the information for this food item.' 
              : 'Fill in the information for the new food item.'}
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
              placeholder="e.g., Chicken Breast"
            />
          </FormGroup>

          <FormGroup>
            <Label>Description</Label>
            <TextArea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Optional description of the food item"
            />
          </FormGroup>

          <FormGroup>
            <Label>Unit *</Label>
            <Input
              type="text"
              name="unit"
              value={formData.unit}
              onChange={handleChange}
              required
              placeholder="e.g., g, oz, cup, piece"
            />
          </FormGroup>

          <FormRow>
            <FormGroup>
              <Label>Calories (kcal)</Label>
              <Input
                type="number"
                name="calories"
                value={formData.calories}
                onChange={handleChange}
                min="0"
                step="0.1"
                placeholder="e.g., 165"
              />
            </FormGroup>

            <FormGroup>
              <Label>Protein (g)</Label>
              <Input
                type="number"
                name="protein"
                value={formData.protein}
                onChange={handleChange}
                min="0"
                step="0.1"
                placeholder="e.g., 31"
              />
            </FormGroup>

            <FormGroup>
              <Label>Carbs (g)</Label>
              <Input
                type="number"
                name="carbs"
                value={formData.carbs}
                onChange={handleChange}
                min="0"
                step="0.1"
                placeholder="e.g., 0"
              />
            </FormGroup>

            <FormGroup>
              <Label>Fat (g)</Label>
              <Input
                type="number"
                name="fat"
                value={formData.fat}
                onChange={handleChange}
                min="0"
                step="0.1"
                placeholder="e.g., 3.6"
              />
            </FormGroup>
          </FormRow>

          {error && <ErrorMessage>{error}</ErrorMessage>}

          <FormActions>
            <Button type="submit" disabled={loading}>
              {loading ? 'Saving...' : isEditMode ? 'Update Food' : 'Create Food'}
            </Button>
            <Button type="button" variant="secondary" onClick={() => navigate('/foods')}>
              Cancel
            </Button>
          </FormActions>
        </form>
      </Card>
    </PageContainer>
  );
};

