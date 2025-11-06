import 'reflect-metadata';
import { Container } from 'inversify';
import { TYPES } from './Container';
import { DatabaseConnection } from '../../database/connection';

// Foods
import { FoodRepository, IFoodRepository } from '../../foods/repositories/FoodRepository';
import { FoodService } from '../../foods/services/FoodService';
import { FoodController } from '../../foods/controllers/FoodController';
import { CreateFoodUseCase } from '../../foods/use-cases/CreateFoodUseCase';
import { GetFoodUseCase } from '../../foods/use-cases/GetFoodUseCase';
import { GetAllFoodsUseCase } from '../../foods/use-cases/GetAllFoodsUseCase';
import { UpdateFoodUseCase } from '../../foods/use-cases/UpdateFoodUseCase';
import { DeleteFoodUseCase } from '../../foods/use-cases/DeleteFoodUseCase';

// Recipes
import { RecipeRepository, IRecipeRepository } from '../../recipes/repositories/RecipeRepository';
import { RecipeService } from '../../recipes/services/RecipeService';
import { RecipeController } from '../../recipes/controllers/RecipeController';
import { CreateRecipeUseCase } from '../../recipes/use-cases/CreateRecipeUseCase';
import { GetRecipeUseCase } from '../../recipes/use-cases/GetRecipeUseCase';
import { GetAllRecipesUseCase } from '../../recipes/use-cases/GetAllRecipesUseCase';
import { UpdateRecipeUseCase } from '../../recipes/use-cases/UpdateRecipeUseCase';
import { DeleteRecipeUseCase } from '../../recipes/use-cases/DeleteRecipeUseCase';

export function configureDI(): Container {
  const container = new Container();

  // Database
  container.bind(TYPES.Database).toConstantValue(DatabaseConnection.getInstance());

  // Foods module
  container.bind<IFoodRepository>(TYPES.FoodRepository).toDynamicValue((context) => {
    return new FoodRepository(context.container.get(TYPES.Database));
  }).inSingletonScope();

  container.bind<CreateFoodUseCase>(TYPES.CreateFoodUseCase).to(CreateFoodUseCase).inSingletonScope();
  container.bind<GetFoodUseCase>(TYPES.GetFoodUseCase).to(GetFoodUseCase).inSingletonScope();
  container.bind<GetAllFoodsUseCase>(TYPES.GetAllFoodsUseCase).to(GetAllFoodsUseCase).inSingletonScope();
  container.bind<UpdateFoodUseCase>(TYPES.UpdateFoodUseCase).to(UpdateFoodUseCase).inSingletonScope();
  container.bind<DeleteFoodUseCase>(TYPES.DeleteFoodUseCase).to(DeleteFoodUseCase).inSingletonScope();
  
  container.bind<FoodService>(TYPES.FoodService).to(FoodService).inSingletonScope();
  container.bind<FoodController>(TYPES.FoodController).to(FoodController).inSingletonScope();

  // Recipes module
  container.bind<IRecipeRepository>(TYPES.RecipeRepository).toDynamicValue((context) => {
    return new RecipeRepository(context.container.get(TYPES.Database));
  }).inSingletonScope();

  container.bind<CreateRecipeUseCase>(TYPES.CreateRecipeUseCase).to(CreateRecipeUseCase).inSingletonScope();
  container.bind<GetRecipeUseCase>(TYPES.GetRecipeUseCase).to(GetRecipeUseCase).inSingletonScope();
  container.bind<GetAllRecipesUseCase>(TYPES.GetAllRecipesUseCase).to(GetAllRecipesUseCase).inSingletonScope();
  container.bind<UpdateRecipeUseCase>(TYPES.UpdateRecipeUseCase).to(UpdateRecipeUseCase).inSingletonScope();
  container.bind<DeleteRecipeUseCase>(TYPES.DeleteRecipeUseCase).to(DeleteRecipeUseCase).inSingletonScope();
  
  container.bind<RecipeService>(TYPES.RecipeService).to(RecipeService).inSingletonScope();
  container.bind<RecipeController>(TYPES.RecipeController).to(RecipeController).inSingletonScope();

  return container;
}

