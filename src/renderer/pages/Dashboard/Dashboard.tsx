import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { Food, Recipe } from '../../types/electron';
import { api } from '../../services/api';
import { Card, CardTitle, CardDescription } from '../../components/Card/Card';
import { Button } from '../../components/Button/Button';
import { PageContainer, PageHeader, PageTitle } from '../../components/PageContainer/PageContainer';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [foods, setFoods] = useState<Food[]>([]);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const [foodsResult, recipesResult] = await Promise.all([
      api.getAllFoods(),
      api.getAllRecipes(),
    ]);

    if (foodsResult.success) {
      setFoods(foodsResult.data);
    }
    if (recipesResult.success) {
      setRecipes(recipesResult.data);
    }
    setLoading(false);
  };

  const totalIngredients = recipes.reduce((sum, recipe) => sum + recipe.ingredients.length, 0);
  const avgIngredientsPerRecipe = recipes.length > 0 
    ? (totalIngredients / recipes.length).toFixed(1) 
    : '0';

  const recentFoods = foods.slice(0, 5);
  const recentRecipes = recipes.slice(0, 5);

  if (loading) {
    return (
      <PageContainer>
        <LoadingMessage>Loading dashboard...</LoadingMessage>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <PageHeader>
        <PageTitle>Dashboard</PageTitle>
      </PageHeader>

      <StatsGrid>
        <StatCard>
          <StatIcon>🍎</StatIcon>
          <StatValue>{foods.length}</StatValue>
          <StatLabel>Total Foods</StatLabel>
          <StatAction>
            <Button onClick={() => navigate('/foods')}>View All</Button>
          </StatAction>
        </StatCard>

        <StatCard>
          <StatIcon>📖</StatIcon>
          <StatValue>{recipes.length}</StatValue>
          <StatLabel>Total Recipes</StatLabel>
          <StatAction>
            <Button onClick={() => navigate('/recipes')}>View All</Button>
          </StatAction>
        </StatCard>

        <StatCard>
          <StatIcon>🥘</StatIcon>
          <StatValue>{totalIngredients}</StatValue>
          <StatLabel>Total Ingredients Used</StatLabel>
          <StatDescription>Across all recipes</StatDescription>
        </StatCard>

        <StatCard>
          <StatIcon>📊</StatIcon>
          <StatValue>{avgIngredientsPerRecipe}</StatValue>
          <StatLabel>Avg. Ingredients per Recipe</StatLabel>
          <StatDescription>Average complexity</StatDescription>
        </StatCard>
      </StatsGrid>

      <ContentGrid>
        <Section>
          <SectionHeader>
            <div>
              <SectionTitle>Recent Foods</SectionTitle>
              <SectionSubtitle>Latest additions to your food database</SectionSubtitle>
            </div>
            <Button onClick={() => navigate('/foods/new')}>+ Add Food</Button>
          </SectionHeader>
          
          <SectionCard>
            {recentFoods.length === 0 ? (
              <EmptyState>
                <EmptyIcon>🍎</EmptyIcon>
                <EmptyTitle>No foods yet</EmptyTitle>
                <EmptyDescription>Start by adding your first food item</EmptyDescription>
                <Button onClick={() => navigate('/foods/new')}>Add Your First Food</Button>
              </EmptyState>
            ) : (
              <ItemList>
                {recentFoods.map(food => (
                  <Item key={food.id} onClick={() => navigate(`/foods/edit/${food.id}`)}>
                    <ItemIcon>🍽️</ItemIcon>
                    <ItemContent>
                      <ItemTitle>{food.name}</ItemTitle>
                      <ItemMeta>
                        {food.calories && `${food.calories} kcal`}
                        {food.protein && ` • ${food.protein}g protein`}
                      </ItemMeta>
                    </ItemContent>
                    <ItemArrow>→</ItemArrow>
                  </Item>
                ))}
              </ItemList>
            )}
          </SectionCard>
        </Section>

        <Section>
          <SectionHeader>
            <div>
              <SectionTitle>Recent Recipes</SectionTitle>
              <SectionSubtitle>Latest recipes you've created</SectionSubtitle>
            </div>
            <Button onClick={() => navigate('/recipes/new')}>+ Add Recipe</Button>
          </SectionHeader>
          
          <SectionCard>
            {recentRecipes.length === 0 ? (
              <EmptyState>
                <EmptyIcon>📖</EmptyIcon>
                <EmptyTitle>No recipes yet</EmptyTitle>
                <EmptyDescription>Create your first recipe using your foods</EmptyDescription>
                <Button onClick={() => navigate('/recipes/new')}>Create Your First Recipe</Button>
              </EmptyState>
            ) : (
              <ItemList>
                {recentRecipes.map(recipe => (
                  <Item key={recipe.id} onClick={() => navigate(`/recipes/edit/${recipe.id}`)}>
                    <ItemIcon>📖</ItemIcon>
                    <ItemContent>
                      <ItemTitle>{recipe.name}</ItemTitle>
                      <ItemMeta>
                        {recipe.ingredients.length} ingredients
                        {recipe.servings && ` • ${recipe.servings} servings`}
                        {recipe.prepTime && ` • ${recipe.prepTime + (recipe.cookTime || 0)} min total`}
                      </ItemMeta>
                    </ItemContent>
                    <ItemArrow>→</ItemArrow>
                  </Item>
                ))}
              </ItemList>
            )}
          </SectionCard>
        </Section>
      </ContentGrid>

      <WelcomeSection>
        <WelcomeCard>
          <WelcomeIcon>👋</WelcomeIcon>
          <WelcomeContent>
            <WelcomeTitle>Welcome to Recipe Manager</WelcomeTitle>
            <WelcomeDescription>
              Manage your foods and recipes with ease. Start by adding foods to your database, 
              then create delicious recipes by combining them together.
            </WelcomeDescription>
          </WelcomeContent>
        </WelcomeCard>
      </WelcomeSection>
    </PageContainer>
  );
};

const LoadingMessage = styled.div`
  text-align: center;
  padding: 48px;
  font-size: 16px;
  color: #6b7280;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 24px;
  margin-bottom: 32px;
`;

const StatCard = styled(Card)`
  text-align: center;
  padding: 32px 24px;
`;

const StatIcon = styled.div`
  font-size: 48px;
  margin-bottom: 16px;
`;

const StatValue = styled.div`
  font-size: 36px;
  font-weight: 700;
  color: #111827;
  margin-bottom: 8px;
`;

const StatLabel = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #6b7280;
  margin-bottom: 4px;
`;

const StatDescription = styled.div`
  font-size: 12px;
  color: #9ca3af;
  margin-bottom: 16px;
`;

const StatAction = styled.div`
  margin-top: 16px;
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 24px;
  margin-bottom: 32px;
`;

const Section = styled.div``;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16px;
`;

const SectionTitle = styled.h2`
  font-size: 20px;
  font-weight: 700;
  color: #111827;
`;

const SectionSubtitle = styled.p`
  font-size: 14px;
  color: #6b7280;
  margin-top: 4px;
`;

const SectionCard = styled(Card)`
  min-height: 300px;
`;

const ItemList = styled.div`
  display: flex;
  flex-direction: column;
`;

const Item = styled.div`
  display: flex;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid #e5e7eb;
  cursor: pointer;
  transition: all 0.2s ease;

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: #f5f7f5;
  }
`;

const ItemIcon = styled.div`
  font-size: 24px;
  margin-right: 12px;
`;

const ItemContent = styled.div`
  flex: 1;
`;

const ItemTitle = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #111827;
  margin-bottom: 4px;
`;

const ItemMeta = styled.div`
  font-size: 12px;
  color: #6b7280;
`;

const ItemArrow = styled.div`
  font-size: 18px;
  color: #9ca3af;
`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px 24px;
  text-align: center;
`;

const EmptyIcon = styled.div`
  font-size: 64px;
  margin-bottom: 16px;
  opacity: 0.5;
`;

const EmptyTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: #111827;
  margin-bottom: 8px;
`;

const EmptyDescription = styled.p`
  font-size: 14px;
  color: #6b7280;
  margin-bottom: 24px;
`;

const WelcomeSection = styled.div`
  margin-top: 32px;
`;

const WelcomeCard = styled(Card)`
  display: flex;
  align-items: center;
  padding: 32px;
  background: linear-gradient(135deg, #8ba888 0%, #92b4a7 100%);
  color: white;
`;

const WelcomeIcon = styled.div`
  font-size: 64px;
  margin-right: 24px;
`;

const WelcomeContent = styled.div``;

const WelcomeTitle = styled.h2`
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 8px;
`;

const WelcomeDescription = styled.p`
  font-size: 14px;
  opacity: 0.9;
  line-height: 1.6;
`;

