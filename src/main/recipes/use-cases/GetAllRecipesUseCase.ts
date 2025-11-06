import { inject, injectable } from 'inversify';
import { TYPES } from '../../shared/di/Container';
import { IRecipeRepository } from '../repositories/RecipeRepository';
import { Recipe } from '../domain/Recipe';

@injectable()
export class GetAllRecipesUseCase {
  constructor(
    @inject(TYPES.RecipeRepository) private recipeRepository: IRecipeRepository
  ) {}

  execute(): Recipe[] {
    return this.recipeRepository.findAll();
  }
}

