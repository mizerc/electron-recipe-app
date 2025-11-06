import { inject, injectable } from 'inversify';
import { TYPES } from '../../shared/di/Container';
import { IFoodRepository } from '../repositories/FoodRepository';
import { CreateFoodDto } from '../dto/CreateFoodDto';
import { Food } from '../domain/Food';
import { Validator } from '../../shared/validators/Validator';

@injectable()
export class CreateFoodUseCase {
  constructor(
    @inject(TYPES.FoodRepository) private foodRepository: IFoodRepository
  ) {}

  async execute(dto: CreateFoodDto): Promise<Food> {
    await Validator.validate(dto);
    
    const food = Food.create(
      dto.name,
      dto.unit,
      dto.description,
      dto.calories,
      dto.protein,
      dto.carbs,
      dto.fat
    );

    return this.foodRepository.create(food);
  }
}

