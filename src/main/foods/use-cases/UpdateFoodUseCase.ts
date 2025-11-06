import { inject, injectable } from 'inversify';
import { TYPES } from '../../shared/di/Container';
import { IFoodRepository } from '../repositories/FoodRepository';
import { UpdateFoodDto } from '../dto/UpdateFoodDto';
import { Food } from '../domain/Food';
import { Validator } from '../../shared/validators/Validator';

@injectable()
export class UpdateFoodUseCase {
  constructor(
    @inject(TYPES.FoodRepository) private foodRepository: IFoodRepository
  ) {}

  async execute(id: number, dto: UpdateFoodDto): Promise<Food> {
    await Validator.validate(dto);
    return this.foodRepository.update(id, dto);
  }
}

