import { inject, injectable } from 'inversify';
import { TYPES } from '../../shared/di/Container';
import { IRecipeRepository } from '../repositories/RecipeRepository';

@injectable()
export class DeleteRecipeUseCase {
  constructor(
    @inject(TYPES.RecipeRepository) private recipeRepository: IRecipeRepository
  ) {}

  execute(id: number): void {
    this.recipeRepository.delete(id);
  }
}

