import { inject, injectable } from 'inversify';
import { TYPES } from '../../shared/di/Container';
import { CreateFoodUseCase } from '../use-cases/CreateFoodUseCase';
import { GetFoodUseCase } from '../use-cases/GetFoodUseCase';
import { GetAllFoodsUseCase } from '../use-cases/GetAllFoodsUseCase';
import { UpdateFoodUseCase } from '../use-cases/UpdateFoodUseCase';
import { DeleteFoodUseCase } from '../use-cases/DeleteFoodUseCase';
import { CreateFoodDto } from '../dto/CreateFoodDto';
import { UpdateFoodDto } from '../dto/UpdateFoodDto';
import { Food } from '../domain/Food';

@injectable()
export class FoodService {
  constructor(
    @inject(TYPES.CreateFoodUseCase) private createFoodUseCase: CreateFoodUseCase,
    @inject(TYPES.GetFoodUseCase) private getFoodUseCase: GetFoodUseCase,
    @inject(TYPES.GetAllFoodsUseCase) private getAllFoodsUseCase: GetAllFoodsUseCase,
    @inject(TYPES.UpdateFoodUseCase) private updateFoodUseCase: UpdateFoodUseCase,
    @inject(TYPES.DeleteFoodUseCase) private deleteFoodUseCase: DeleteFoodUseCase
  ) {}

  async create(dto: CreateFoodDto): Promise<Food> {
    return this.createFoodUseCase.execute(dto);
  }

  getById(id: number): Food {
    return this.getFoodUseCase.execute(id);
  }

  getAll(): Food[] {
    return this.getAllFoodsUseCase.execute();
  }

  async update(id: number, dto: UpdateFoodDto): Promise<Food> {
    return this.updateFoodUseCase.execute(id, dto);
  }

  delete(id: number): void {
    this.deleteFoodUseCase.execute(id);
  }
}

