import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout/Layout';
import { Dashboard } from './pages/Dashboard/Dashboard';
import { FoodsList } from './pages/Foods/FoodsList';
import { FoodForm } from './pages/Foods/FoodForm';
import { RecipesList } from './pages/Recipes/RecipesList';
import { RecipeForm } from './pages/Recipes/RecipeForm';

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/foods" element={<FoodsList />} />
          <Route path="/foods/new" element={<FoodForm />} />
          <Route path="/foods/edit/:id" element={<FoodForm />} />
          <Route path="/recipes" element={<RecipesList />} />
          <Route path="/recipes/new" element={<RecipeForm />} />
          <Route path="/recipes/edit/:id" element={<RecipeForm />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;

