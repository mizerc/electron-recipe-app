import { inject, injectable } from 'inversify';
import { TYPES } from '../../shared/di/Container';
import { IRecipeRepository } from '../repositories/RecipeRepository';
import { CreateRecipeDto } from '../dto/CreateRecipeDto';
import { Recipe } from '../domain/Recipe';
import { Validator } from '../../shared/validators/Validator';

@injectable()
export class CreateRecipeUseCase {
  constructor(
    @inject(TYPES.RecipeRepository) private recipeRepository: IRecipeRepository
  ) {}

  async execute(dto: CreateRecipeDto): Promise<Recipe> {
    await Validator.validate(dto);
    
    const recipe = Recipe.create(
      dto.name,
      dto.description,
      dto.instructions,
      dto.prepTime,
      dto.cookTime,
      dto.servings
    );

    return this.recipeRepository.create(recipe, dto.ingredients);
  }
}

