import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { Recipe } from '../../types/electron';
import { api } from '../../services/api';
import { Table } from '../../components/Table/Table';
import { Button } from '../../components/Button/Button';
import { PageContainer, PageHeader, PageTitle, PageActions } from '../../components/PageContainer/PageContainer';

export const RecipesList: React.FC = () => {
  const navigate = useNavigate();
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadRecipes = async () => {
    setLoading(true);
    setError(null);
    const result = await api.getAllRecipes();
    if (result.success) {
      setRecipes(result.data);
    } else {
      setError(result.error);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadRecipes();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this recipe?')) {
      return;
    }

    const result = await api.deleteRecipe(id);
    if (result.success) {
      loadRecipes();
    } else {
      alert('Failed to delete recipe: ' + result.error);
    }
  };

  const columns = [
    { header: 'Name', accessor: 'name' as keyof Recipe },
    { header: 'Description', accessor: (row: Recipe) => row.description || '-' },
    { 
      header: 'Prep Time', 
      accessor: (row: Recipe) => row.prepTime ? `${row.prepTime} min` : '-',
      width: '120px'
    },
    { 
      header: 'Cook Time', 
      accessor: (row: Recipe) => row.cookTime ? `${row.cookTime} min` : '-',
      width: '120px'
    },
    { 
      header: 'Servings', 
      accessor: (row: Recipe) => row.servings?.toString() || '-',
      width: '100px'
    },
    {
      header: 'Ingredients',
      accessor: (row: Recipe) => `${row.ingredients.length} items`,
      width: '120px'
    },
    {
      header: 'Actions',
      accessor: (row: Recipe) => (
        <ActionButtons>
          <ActionButton onClick={(e) => { e.stopPropagation(); navigate(`/recipes/edit/${row.id}`); }}>
            👁️ View
          </ActionButton>
          <ActionButton onClick={(e) => { e.stopPropagation(); navigate(`/recipes/edit/${row.id}`); }}>
            ✏️ Edit
          </ActionButton>
          <ActionButton onClick={(e) => { e.stopPropagation(); handleDelete(row.id); }}>
            🗑️ Delete
          </ActionButton>
        </ActionButtons>
      ),
      width: '200px'
    },
  ];

  if (loading) {
    return (
      <PageContainer>
        <LoadingMessage>Loading recipes...</LoadingMessage>
      </PageContainer>
    );
  }

  if (error) {
    return (
      <PageContainer>
        <ErrorMessage>Error: {error}</ErrorMessage>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <PageHeader>
        <PageTitle>Recipes</PageTitle>
        <PageActions>
          <Button onClick={() => navigate('/recipes/new')}>
            + Add New Recipe
          </Button>
        </PageActions>
      </PageHeader>
      <Table columns={columns} data={recipes} />
    </PageContainer>
  );
};

const ActionButtons = styled.div`
  display: flex;
  gap: 8px;
`;

const ActionButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px 8px;
  font-size: 12px;
  color: #6b7280;
  border-radius: 4px;
  transition: all 0.2s ease;

  &:hover {
    background: #f0f3f0;
    color: #374151;
  }
`;

const LoadingMessage = styled.div`
  text-align: center;
  padding: 48px;
  font-size: 16px;
  color: #6b7280;
`;

const ErrorMessage = styled.div`
  text-align: center;
  padding: 48px;
  font-size: 16px;
  color: #e07856;
`;

