import { inject, injectable } from 'inversify';
import { TYPES } from '../../shared/di/Container';
import { IRecipeRepository } from '../repositories/RecipeRepository';
import { Recipe } from '../domain/Recipe';
import { NotFoundError } from '../../shared/errors/AppError';

@injectable()
export class GetRecipeUseCase {
  constructor(
    @inject(TYPES.RecipeRepository) private recipeRepository: IRecipeRepository
  ) {}

  execute(id: number): Recipe {
    const recipe = this.recipeRepository.findById(id);
    if (!recipe) {
      throw new NotFoundError('Recipe', id);
    }
    return recipe;
  }
}

