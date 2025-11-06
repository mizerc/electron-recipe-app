import { inject, injectable } from 'inversify';
import { TYPES } from '../../shared/di/Container';
import { CreateRecipeUseCase } from '../use-cases/CreateRecipeUseCase';
import { GetRecipeUseCase } from '../use-cases/GetRecipeUseCase';
import { GetAllRecipesUseCase } from '../use-cases/GetAllRecipesUseCase';
import { UpdateRecipeUseCase } from '../use-cases/UpdateRecipeUseCase';
import { DeleteRecipeUseCase } from '../use-cases/DeleteRecipeUseCase';
import { CreateRecipeDto } from '../dto/CreateRecipeDto';
import { UpdateRecipeDto } from '../dto/UpdateRecipeDto';
import { Recipe } from '../domain/Recipe';

@injectable()
export class RecipeService {
  constructor(
    @inject(TYPES.CreateRecipeUseCase) private createRecipeUseCase: CreateRecipeUseCase,
    @inject(TYPES.GetRecipeUseCase) private getRecipeUseCase: GetRecipeUseCase,
    @inject(TYPES.GetAllRecipesUseCase) private getAllRecipesUseCase: GetAllRecipesUseCase,
    @inject(TYPES.UpdateRecipeUseCase) private updateRecipeUseCase: UpdateRecipeUseCase,
    @inject(TYPES.DeleteRecipeUseCase) private deleteRecipeUseCase: DeleteRecipeUseCase
  ) {}

  async create(dto: CreateRecipeDto): Promise<Recipe> {
    return this.createRecipeUseCase.execute(dto);
  }

  getById(id: number): Recipe {
    return this.getRecipeUseCase.execute(id);
  }

  getAll(): Recipe[] {
    return this.getAllRecipesUseCase.execute();
  }

  async update(id: number, dto: UpdateRecipeDto): Promise<Recipe> {
    return this.updateRecipeUseCase.execute(id, dto);
  }

  delete(id: number): void {
    this.deleteRecipeUseCase.execute(id);
  }
}

