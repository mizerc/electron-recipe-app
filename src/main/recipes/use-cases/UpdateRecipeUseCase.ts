import { inject, injectable } from 'inversify';
import { TYPES } from '../../shared/di/Container';
import { IRecipeRepository } from '../repositories/RecipeRepository';
import { UpdateRecipeDto } from '../dto/UpdateRecipeDto';
import { Recipe } from '../domain/Recipe';
import { Validator } from '../../shared/validators/Validator';

@injectable()
export class UpdateRecipeUseCase {
  constructor(
    @inject(TYPES.RecipeRepository) private recipeRepository: IRecipeRepository
  ) {}

  async execute(id: number, dto: UpdateRecipeDto): Promise<Recipe> {
    await Validator.validate(dto);
    return this.recipeRepository.update(id, dto, dto.ingredients);
  }
}

