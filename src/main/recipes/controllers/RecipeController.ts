import { inject, injectable } from 'inversify';
import { TYPES } from '../../shared/di/Container';
import { RecipeService } from '../services/RecipeService';
import { CreateRecipeDto } from '../dto/CreateRecipeDto';
import { UpdateRecipeDto } from '../dto/UpdateRecipeDto';
import { Result } from '../../shared/types/Result';
import { Recipe } from '../domain/Recipe';
import { ErrorHandler } from '../../shared/errors/ErrorHandler';
import { plainToClass } from 'class-transformer';

@injectable()
export class RecipeController {
  constructor(
    @inject(TYPES.RecipeService) private recipeService: RecipeService
  ) {}

  async create(data: any): Promise<Result<Recipe>> {
    try {
      const dto = plainToClass(CreateRecipeDto, data);
      const recipe = await this.recipeService.create(dto);
      return { success: true, data: recipe };
    } catch (error) {
      return ErrorHandler.handle(error as Error);
    }
  }

  async getById(id: number): Promise<Result<Recipe>> {
    try {
      const recipe = this.recipeService.getById(id);
      return { success: true, data: recipe };
    } catch (error) {
      return ErrorHandler.handle(error as Error);
    }
  }

  async getAll(): Promise<Result<Recipe[]>> {
    try {
      const recipes = this.recipeService.getAll();
      return { success: true, data: recipes };
    } catch (error) {
      return ErrorHandler.handle(error as Error);
    }
  }

  async update(id: number, data: any): Promise<Result<Recipe>> {
    try {
      const dto = plainToClass(UpdateRecipeDto, data);
      const recipe = await this.recipeService.update(id, dto);
      return { success: true, data: recipe };
    } catch (error) {
      return ErrorHandler.handle(error as Error);
    }
  }

  async delete(id: number): Promise<Result<void>> {
    try {
      this.recipeService.delete(id);
      return { success: true, data: undefined };
    } catch (error) {
      return ErrorHandler.handle(error as Error);
    }
  }
}

