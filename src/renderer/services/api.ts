import { Food, Recipe, Result } from '../types/electron';

class API {
  private get electron() {
    return window.electronAPI;
  }

  // Food APIs
  async createFood(data: any): Promise<Result<Food>> {
    return this.electron.food.create(data);
  }

  async getFood(id: number): Promise<Result<Food>> {
    return this.electron.food.getById(id);
  }

  async getAllFoods(): Promise<Result<Food[]>> {
    return this.electron.food.getAll();
  }

  async updateFood(id: number, data: any): Promise<Result<Food>> {
    return this.electron.food.update(id, data);
  }

  async deleteFood(id: number): Promise<Result<void>> {
    return this.electron.food.delete(id);
  }

  // Recipe APIs
  async createRecipe(data: any): Promise<Result<Recipe>> {
    return this.electron.recipe.create(data);
  }

  async getRecipe(id: number): Promise<Result<Recipe>> {
    return this.electron.recipe.getById(id);
  }

  async getAllRecipes(): Promise<Result<Recipe[]>> {
    return this.electron.recipe.getAll();
  }

  async updateRecipe(id: number, data: any): Promise<Result<Recipe>> {
    return this.electron.recipe.update(id, data);
  }

  async deleteRecipe(id: number): Promise<Result<void>> {
    return this.electron.recipe.delete(id);
  }
}

export const api = new API();

