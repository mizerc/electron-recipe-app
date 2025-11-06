import 'reflect-metadata';
import { Container as InversifyContainer } from 'inversify';

// Symbols for dependency injection
export const TYPES = {
  // Database
  Database: Symbol.for('Database'),
  
  // Foods
  FoodRepository: Symbol.for('FoodRepository'),
  FoodService: Symbol.for('FoodService'),
  FoodController: Symbol.for('FoodController'),
  CreateFoodUseCase: Symbol.for('CreateFoodUseCase'),
  GetFoodUseCase: Symbol.for('GetFoodUseCase'),
  GetAllFoodsUseCase: Symbol.for('GetAllFoodsUseCase'),
  UpdateFoodUseCase: Symbol.for('UpdateFoodUseCase'),
  DeleteFoodUseCase: Symbol.for('DeleteFoodUseCase'),
  
  // Recipes
  RecipeRepository: Symbol.for('RecipeRepository'),
  RecipeService: Symbol.for('RecipeService'),
  RecipeController: Symbol.for('RecipeController'),
  CreateRecipeUseCase: Symbol.for('CreateRecipeUseCase'),
  GetRecipeUseCase: Symbol.for('GetRecipeUseCase'),
  GetAllRecipesUseCase: Symbol.for('GetAllRecipesUseCase'),
  UpdateRecipeUseCase: Symbol.for('UpdateRecipeUseCase'),
  DeleteRecipeUseCase: Symbol.for('DeleteRecipeUseCase'),
};

export class DIContainer {
  private static container: InversifyContainer;

  public static getContainer(): InversifyContainer {
    if (!DIContainer.container) {
      DIContainer.container = new InversifyContainer();
    }
    return DIContainer.container;
  }

  public static reset(): void {
    DIContainer.container = new InversifyContainer();
  }
}

