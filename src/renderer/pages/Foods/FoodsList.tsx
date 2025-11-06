import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { Food } from '../../types/electron';
import { api } from '../../services/api';
import { Table } from '../../components/Table/Table';
import { Button, IconButton } from '../../components/Button/Button';
import { PageContainer, PageHeader, PageTitle, PageActions } from '../../components/PageContainer/PageContainer';

export const FoodsList: React.FC = () => {
  const navigate = useNavigate();
  const [foods, setFoods] = useState<Food[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadFoods = async () => {
    setLoading(true);
    setError(null);
    const result = await api.getAllFoods();
    if (result.success) {
      setFoods(result.data);
    } else {
      setError(result.error);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadFoods();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this food item?')) {
      return;
    }

    const result = await api.deleteFood(id);
    if (result.success) {
      loadFoods();
    } else {
      alert('Failed to delete food: ' + result.error);
    }
  };

  const columns = [
    { header: 'Name', accessor: 'name' as keyof Food },
    { header: 'Description', accessor: (row: Food) => row.description || '-' },
    { header: 'Unit', accessor: 'unit' as keyof Food, width: '100px' },
    { 
      header: 'Calories', 
      accessor: (row: Food) => row.calories !== null ? `${row.calories} kcal` : '-',
      width: '120px'
    },
    { 
      header: 'Protein', 
      accessor: (row: Food) => row.protein !== null ? `${row.protein}g` : '-',
      width: '100px'
    },
    { 
      header: 'Carbs', 
      accessor: (row: Food) => row.carbs !== null ? `${row.carbs}g` : '-',
      width: '100px'
    },
    { 
      header: 'Fat', 
      accessor: (row: Food) => row.fat !== null ? `${row.fat}g` : '-',
      width: '100px'
    },
    {
      header: 'Actions',
      accessor: (row: Food) => (
        <ActionButtons>
          <ActionButton onClick={(e) => { e.stopPropagation(); navigate(`/foods/edit/${row.id}`); }}>
            👁️ View
          </ActionButton>
          <ActionButton onClick={(e) => { e.stopPropagation(); navigate(`/foods/edit/${row.id}`); }}>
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
        <LoadingMessage>Loading foods...</LoadingMessage>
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
        <PageTitle>Foods</PageTitle>
        <PageActions>
          <Button onClick={() => navigate('/foods/new')}>
            + Add New Food
          </Button>
        </PageActions>
      </PageHeader>
      <Table columns={columns} data={foods} />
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

