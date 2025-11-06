import { inject, injectable } from 'inversify';
import { TYPES } from '../../shared/di/Container';
import { FoodService } from '../services/FoodService';
import { CreateFoodDto } from '../dto/CreateFoodDto';
import { UpdateFoodDto } from '../dto/UpdateFoodDto';
import { Result } from '../../shared/types/Result';
import { Food } from '../domain/Food';
import { ErrorHandler } from '../../shared/errors/ErrorHandler';
import { plainToClass } from 'class-transformer';

@injectable()
export class FoodController {
  constructor(
    @inject(TYPES.FoodService) private foodService: FoodService
  ) {}

  async create(data: any): Promise<Result<Food>> {
    try {
      const dto = plainToClass(CreateFoodDto, data);
      const food = await this.foodService.create(dto);
      return { success: true, data: food };
    } catch (error) {
      return ErrorHandler.handle(error as Error);
    }
  }

  async getById(id: number): Promise<Result<Food>> {
    try {
      const food = this.foodService.getById(id);
      return { success: true, data: food };
    } catch (error) {
      return ErrorHandler.handle(error as Error);
    }
  }

  async getAll(): Promise<Result<Food[]>> {
    try {
      const foods = this.foodService.getAll();
      return { success: true, data: foods };
    } catch (error) {
      return ErrorHandler.handle(error as Error);
    }
  }

  async update(id: number, data: any): Promise<Result<Food>> {
    try {
      const dto = plainToClass(UpdateFoodDto, data);
      const food = await this.foodService.update(id, dto);
      return { success: true, data: food };
    } catch (error) {
      return ErrorHandler.handle(error as Error);
    }
  }

  async delete(id: number): Promise<Result<void>> {
    try {
      this.foodService.delete(id);
      return { success: true, data: undefined };
    } catch (error) {
      return ErrorHandler.handle(error as Error);
    }
  }
}

